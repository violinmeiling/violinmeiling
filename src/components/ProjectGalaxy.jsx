import { useEffect, useRef, useState } from 'react';
import { Star } from 'lucide-react';
import ProjectCard from './ProjectCard';
import PortfolioDialog from './PortfolioDialog';

const initialPositions = [
  [24, 6], [59, 13], [25, 24],
  [69, 26], [86, 8], [68, 38],
  [15, 40], [85, 62], [49, 64],
  [20, 74], [72, 78], [37, 88],
  [44, 32], [83, 48],
];
const markerCenter = 12;
const labelGap = 14;

function minimumSpanningTree(points) {
  const connected = new Set([0]);
  const links = [];
  while (connected.size < points.length) {
    let best;
    let shortest = Infinity;
    for (const from of connected) {
      const [x, y] = points[from];
      points.forEach(([otherX, otherY], to) => {
        if (connected.has(to)) return;
        const distance = (x - otherX) ** 2 + (y - otherY) ** 2;
        if (distance < shortest) {
          shortest = distance;
          best = [from, to];
        }
      });
    }
    links.push(best);
    connected.add(best[1]);
  }
  return links;
}

const edges = minimumSpanningTree(initialPositions);

const influence = initialPositions.map((_, origin) => {
  const weights = initialPositions.map(() => 0);
  const queue = [origin];
  weights[origin] = 1;
  for (const node of queue) {
    for (const [from, to] of edges) {
      const neighbor = node === from ? to : node === to ? from : -1;
      if (neighbor < 0 || weights[neighbor]) continue;
      weights[neighbor] = weights[node] * 0.63;
      queue.push(neighbor);
    }
  }
  return weights;
});

function constrain(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function centerNodes(nodes, held) {
  for (const axis of ['x', 'y']) {
    const mean = nodes.reduce((sum, node) => sum + node[axis], 0) / nodes.length;
    const offset = constrain(mean, 47, 53) - mean;
    nodes.forEach((node, i) => {
      if (i !== held) node[axis] = constrain(node[axis] + offset, ...node.bounds[axis]);
    });
  }
}

function overlapOnAxis(a, b, axis) {
  const left = a[axis] <= b[axis] ? a : b;
  const right = left === a ? b : a;
  return 100 - left.bounds[axis][1] + right.bounds[axis][0] - (right[axis] - left[axis]);
}

function roomOnAxis(a, b, axis, fixedA, fixedB) {
  const aFirst = a[axis] <= b[axis];
  const roomA = fixedA ? 0 : aFirst ? a[axis] - a.bounds[axis][0] : a.bounds[axis][1] - a[axis];
  const roomB = fixedB ? 0 : aFirst ? b.bounds[axis][1] - b[axis] : b[axis] - b.bounds[axis][0];
  return roomA + roomB;
}

function pushApart(a, b, fixedA, fixedB, { width, height }, gapX, gapY) {
  const overlapX = overlapOnAxis(a, b, 'x') + gapX;
  if (overlapX < 0.01) return false;
  const overlapY = overlapOnAxis(a, b, 'y') + gapY;
  if (overlapY < 0.01) return false;
  const roomX = roomOnAxis(a, b, 'x', fixedA, fixedB);
  const roomY = roomOnAxis(a, b, 'y', fixedA, fixedB);
  if (roomX <= 0.01 && roomY <= 0.01) return false;
  const fitsX = roomX >= overlapX;
  const fitsY = roomY >= overlapY;
  const useX = fitsX !== fitsY ? fitsX : roomY <= 0.01 || (roomX > 0.01 && overlapX * width <= overlapY * height);
  const axis = useX ? 'x' : 'y';
  const overlap = useX ? overlapX : overlapY;
  const aFirst = a[axis] <= b[axis];
  const left = aFirst ? a : b;
  const right = aFirst ? b : a;
  const roomA = (aFirst ? fixedA : fixedB) ? 0 : left[axis] - left.bounds[axis][0];
  const roomB = (aFirst ? fixedB : fixedA) ? 0 : right.bounds[axis][1] - right[axis];
  const moveA = Math.min(roomA, Math.max(overlap / 2, overlap - roomB));
  left[axis] -= moveA;
  right[axis] += Math.min(roomB, overlap - moveA);
  return true;
}

function separateNodes(nodes, layout, held, gap) {
  const gapX = gap / layout.width * 100;
  const gapY = gap / layout.height * 100;
  // Keep the grabbed button under the pointer unless it would cover the center title.
  if (held != null) pushApart(nodes[held], layout.center, false, true, layout, gapX, gapY);
  for (let pass = 0; pass < 20; pass += 1) {
    let adjusted = false;
    for (let i = 0; i < nodes.length; i += 1) {
      adjusted = pushApart(nodes[i], layout.center, i === held, true, layout, gapX, gapY) || adjusted;
      for (let j = i + 1; j < nodes.length; j += 1) {
        adjusted = pushApart(nodes[i], nodes[j], i === held, j === held, layout, gapX, gapY) || adjusted;
      }
    }
    if (!adjusted) break;
  }
  const overlaps = (a, b) => overlapOnAxis(a, b, 'x') > 0.04 && overlapOnAxis(a, b, 'y') > 0.04;
  return nodes.every((node, i) => !overlaps(node, layout.center)
    && !nodes.slice(i + 1).some((other) => overlaps(node, other)));
}

function measureField(field) {
  const { width, height } = field.getBoundingClientRect();
  const title = field.querySelector('.galaxy-center');
  const titleHalfWidth = title.offsetWidth / width * 50;
  const titleHalfHeight = title.offsetHeight / height * 50;
  const bounds = Array.from(field.querySelectorAll('.galaxy-node'), (node) => {
    const halfWidth = node.offsetWidth / width * 50;
    return {
      x: [halfWidth, 100 - halfWidth],
      y: [markerCenter / height * 100, 100 - (node.offsetHeight - markerCenter) / height * 100],
    };
  });
  return {
    width, height, bounds,
    center: {
      x: 50, y: 50,
      bounds: { x: [titleHalfWidth, 100 - titleHalfWidth], y: [titleHalfHeight, 100 - titleHalfHeight] },
    },
  };
}

function createNodes() {
  return initialPositions.map(([x, y]) => ({
    x, y, z: Math.sqrt(1 - ((x - 50) / 65) ** 2 - ((y - 50) / 65) ** 2) * 32,
    vx: 0, vy: 0, vz: 0,
  }));
}

function rotate({ x, y, z }, yaw, pitch) {
  const u = x - 50;
  const v = y - 50;
  const depth = z * Math.cos(yaw) - u * Math.sin(yaw);
  return {
    x: 50 + u * Math.cos(yaw) + z * Math.sin(yaw),
    y: 50 + v * Math.cos(pitch) + depth * Math.sin(pitch),
    z: depth * Math.cos(pitch) - v * Math.sin(pitch),
  };
}

export default function ProjectGalaxy({ projects }) {
  const [positions, setPositions] = useState(createNodes);
  const [selected, setSelected] = useState(null);
  const fieldRef = useRef(null);
  const dialogRef = useRef(null);
  const drag = useRef(null);
  const suppressClick = useRef(false);
  const nodes = useRef(positions);
  const targets = useRef(positions);
  const frame = useRef(null);
  const lastFrame = useRef(null);
  const motionRate = useRef(1);
  const coastUntil = useRef(0);
  const layout = useRef(null);

  useEffect(() => {
    const field = fieldRef.current;
    const observer = new ResizeObserver(() => {
      if (drag.current || !field.offsetWidth || !field.offsetHeight) return;
      const measurement = measureField(field);
      layout.current = measurement;
      const resized = nodes.current.map((node, i) => {
        const bounds = measurement.bounds[i];
        return { ...node, x: constrain(node.x, ...bounds.x), y: constrain(node.y, ...bounds.y), bounds };
      });
      centerNodes(resized);
      if (!separateNodes(resized, measurement, null, labelGap)) {
        separateNodes(resized, measurement, null, 0);
      }
      cancelAnimationFrame(frame.current);
      frame.current = null;
      lastFrame.current = null;
      coastUntil.current = 0;
      targets.current = resized;
      nodes.current = resized.map((node) => ({ ...node, vx: 0, vy: 0, vz: 0 }));
      setPositions(nodes.current);
    });
    observer.observe(field);
    field.querySelectorAll('.galaxy-node, .galaxy-center').forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, []);

  function animate(now) {
    const elapsed = lastFrame.current === null ? 1 / 60 : Math.min((now - lastFrame.current) / 1000, 1 / 30);
    const dt = elapsed * motionRate.current;
    const pull = drag.current;
    if (pull?.pending) {
      updateTargets(pull);
      if (pull.reduced) {
        nodes.current = targets.current.map((node) => ({ ...node, vx: 0, vy: 0, vz: 0 }));
        setPositions(nodes.current);
        frame.current = null;
        lastFrame.current = null;
        return;
      }
    }
    const held = pull && suppressClick.current ? pull.index : null;

    const nextNodes = nodes.current.map((node, i) => {
      const target = targets.current[i];
      const next = { ...node, bounds: target.bounds };
      for (const axis of ['x', 'y', 'z']) {
        const velocity = `v${axis}`;
        const distance = target[axis] - node[axis];
        if (held !== null) {
          const movement = distance * (1 - Math.exp(-(held === i ? 25 : 15) * dt));
          next[axis] += movement;
          next[velocity] = movement / dt;
          continue;
        }
        if (Math.abs(distance) < 0.01 && Math.abs(node[velocity]) < 0.08) {
          next[axis] = target[axis];
          next[velocity] = 0;
          continue;
        }
        const speed = node[velocity] + (distance * 105 - node[velocity] * 17) * dt;
        const proposed = node[axis] + speed * dt;
        next[axis] = axis === 'z' ? proposed : constrain(proposed, ...target.bounds[axis]);
        next[velocity] = next[axis] === proposed ? speed : 0;
      }
      return next;
    });

    const geometry = layout.current;
    const spaced = nextNodes.map((node) => ({ ...node }));
    separateNodes(spaced, geometry, held, labelGap - 4);
    const collisionBlend = 1 - Math.exp(-18 * dt);
    let moving = false;
    nextNodes.forEach((node, i) => {
      const previous = nodes.current[i];
      node.x += (spaced[i].x - node.x) * collisionBlend;
      node.y += (spaced[i].y - node.y) * collisionBlend;
      const dx = node.x - previous.x;
      const dy = node.y - previous.y;
      const pixels = Math.hypot(dx * geometry.width, dy * geometry.height) / 100;
      // Collision resolution can change direction suddenly; limit travel, not the collision target.
      const limit = (i === held ? 1150 : 490) * dt;
      if (pixels > limit) {
        node.x = previous.x + dx * limit / pixels;
        node.y = previous.y + dy * limit / pixels;
      }
      if (held !== null) {
        node.vx = (node.x - previous.x) / dt;
        node.vy = (node.y - previous.y) / dt;
      }
      moving ||= Math.min(pixels, limit) > 0.12 || Math.abs(node.z - previous.z) > 0.015;
    });
    nodes.current = nextNodes;
    setPositions(nodes.current);
    if (moving || now < coastUntil.current) {
      lastFrame.current = now;
      frame.current = requestAnimationFrame(animate);
    } else {
      frame.current = null;
      lastFrame.current = null;
    }
  }

  function scheduleFrame() {
    if (frame.current === null) frame.current = requestAnimationFrame(animate);
  }

  function startDrag(event, index) {
    if (!event.isPrimary || event.button !== 0 || drag.current) return;
    const measurement = measureField(fieldRef.current);
    layout.current = measurement;
    suppressClick.current = false;
    motionRate.current = event.pointerType === 'touch' ? 0.58 : 1;
    coastUntil.current = 0;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    drag.current = {
      id: event.pointerId, index, clientX: event.clientX, clientY: event.clientY,
      basis: nodes.current, ...measurement,
      reduced,
      sample: { dx: 0, dy: 0, time: event.timeStamp, vx: 0, vy: 0 },
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveStar(event) {
    const start = drag.current;
    if (start?.id !== event.pointerId) return;
    const dx = event.clientX - start.clientX;
    const dy = event.clientY - start.clientY;
    if (!suppressClick.current && Math.hypot(dx, dy) < 6) return;
    if (!suppressClick.current) start.basis = nodes.current;
    suppressClick.current = true;
    if (!start.reduced) {
      const last = start.sample;
      const elapsed = event.timeStamp - last.time;
      const rate = 1000 / Math.max(elapsed, 16);
      const blend = elapsed > 100 ? 1 : 0.65;
      start.sample = {
        dx, dy, time: event.timeStamp,
        vx: last.vx * (1 - blend) + (dx - last.dx) * rate * blend,
        vy: last.vy * (1 - blend) + (dy - last.dy) * rate * blend,
      };
    }
    start.pending = { dx, dy };
    scheduleFrame();
  }

  function updateTargets(start) {
    const { dx, dy } = start.pending;
    start.pending = null;
    const yaw = start.reduced ? 0 : constrain(dx / start.width, -0.5, 0.5);
    const pitch = start.reduced ? 0 : constrain(dy / start.height, -0.5, 0.5);
    const spun = start.basis.map((node) => rotate(node, yaw, pitch));
    const grabbed = start.basis[start.index];
    const grabbedBounds = start.bounds[start.index];
    const x = constrain(grabbed.x + dx / start.width * 100, ...grabbedBounds.x);
    const y = constrain(grabbed.y + dy / start.height * 100, ...grabbedBounds.y);
    const offsetX = x - spun[start.index].x;
    const offsetY = y - spun[start.index].y;
    const proposed = spun.map((node, i) => {
      // The rotation moves the whole web; the local pull keeps the grabbed star under the pointer.
      const weight = 0.16 + influence[start.index][i] * 0.84;
      const bounds = start.bounds[i];
      return {
        x: constrain(node.x + offsetX * weight, ...bounds.x),
        y: constrain(node.y + offsetY * weight, ...bounds.y),
        z: node.z, bounds,
      };
    });
    centerNodes(proposed, start.index);
    for (const [held, gap] of [[start.index, labelGap], [start.index, 8], [null, 8], [start.index, 0], [null, 0]]) {
      // Try keeping the star under the pointer before letting it give way in a tight cluster.
      const spaced = proposed.map((node) => ({ ...node }));
      if (separateNodes(spaced, layout.current, held, gap)) {
        targets.current = spaced;
        break;
      }
    }
  }

  function endDrag(event) {
    const pull = drag.current;
    if (pull?.id !== event.pointerId) return;
    drag.current = null;
    if (!suppressClick.current) return;
    if (pull.pending) updateTargets(pull);
    for (let pass = 0; pass < 3; pass += 1) {
      const centered = targets.current.map((node) => ({ ...node }));
      centerNodes(centered);
      if (!separateNodes(centered, layout.current, null, labelGap)) break;
      targets.current = centered;
    }
    if (pull.reduced) {
      cancelAnimationFrame(frame.current);
      frame.current = null;
      lastFrame.current = null;
      nodes.current = targets.current.map((node) => ({ ...node, vx: 0, vy: 0, vz: 0 }));
      setPositions(nodes.current);
    } else {
      const { vx, vy, time } = pull.sample;
      const speed = Math.hypot(vx, vy);
      const freshness = constrain(1 - (event.timeStamp - time) / 120, 0, 1);
      if (event.type === 'pointerup' && speed * freshness > 35) {
        const scale = Math.min(1, 420 / speed) * freshness;
        // Carry the last flick into the spring, with less momentum farther from the held star.
        nodes.current = nodes.current.map((node, i) => {
          const weight = (0.25 + 0.75 * influence[pull.index][i]) * scale;
          return {
            ...node,
            vx: (node.vx + vx / pull.width * 100 * weight) / 2,
            vy: (node.vy + vy / pull.height * 100 * weight) / 2,
          };
        });
        coastUntil.current = performance.now() + 320;
      }
      scheduleFrame();
    }
  }

  return (
    <section className="portfolio-section section-content" id="projects" aria-labelledby="projects-title">
      <div className="galaxy-field" ref={fieldRef}>
        <svg className="galaxy-edges" aria-hidden="true">
          {edges.map(([from, to]) => (
            <line key={`${from}-${to}`} x1={`${positions[from].x}%`} y1={`${positions[from].y}%`} x2={`${positions[to].x}%`} y2={`${positions[to].y}%`} />
          ))}
        </svg>
        <div className="galaxy-center">
          <h2 id="projects-title">things I've built</h2>
          <p>drag and tap to explore</p>
        </div>
        {projects.map((project, index) => {
          const { x, y, z } = positions[index];
          const depth = constrain((z - 22) / 80, -0.25, 0.25);
          return (
            <button
              key={project.id}
              type="button"
              className="galaxy-node"
              style={{ translate: `${x}cqw ${y}cqh`, '--star-scale': 1 + depth, '--star-opacity': 0.82 + depth * 0.65 }}
              aria-label={project.label ? `${project.label}: ${project.title}` : project.title}
              aria-haspopup="dialog"
              onPointerDown={(event) => startDrag(event, index)}
              onPointerMove={moveStar}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              onLostPointerCapture={endDrag}
              onClick={(event) => {
                if (event.detail !== 0 && suppressClick.current) return;
                event.currentTarget.focus();
                setSelected(project);
                dialogRef.current.showModal();
              }}
            >
              <span className="galaxy-marker" aria-hidden="true">
                <Star size={15} strokeWidth={1.5} />
              </span>
              <span>{project.label ?? project.title}</span>
            </button>
          );
        })}
      </div>
      <PortfolioDialog dialogRef={dialogRef} title={selected?.title ?? 'Project'} iconClose>
        {selected && <ProjectCard project={selected} />}
      </PortfolioDialog>
    </section>
  );
}
