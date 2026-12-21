# hi

*applied ai @ rbc, cs @ penn*

- [blog-of-things](https://www.violinmeiling.net)
- [linkedin](https://www.linkedin.com/in/meilingmathur/)
- preferred coffees: black, latte, cappuccino

## Local preview

Project pages omit the footer and use a softer decorative header background. **Back to home** restores the previous homepage scroll position, or opens the top if you came directly to the project.
The footer’s **top** button scrolls to the top of the current page without navigating.
The project, education, and work experience popups have an X next to the first card title. Education and work experience entries are stacked with thin dividers.
The Awards card and inline Languages row sit below About. The two desktop columns align at the bottom with coursework collapsed, and stack on mobile.

The Time Machine archives use newspaper-style layouts with thin, full-width section dividers. Awards sit beside the main story on desktop and follow it on mobile. Tonka ends with an inline coursework list; Music ends with Ensembles and Repertoire. Content fades in as it comes into view. The **Back** link appears after a short delay, then slides the archive out toward the side it entered from and restores the previous homepage scroll position.

Horizontal swipes on either face of an activity card change cards without scrolling the page. Vertical swipes still scroll the page or the card's details.

Run `npm install` and `npm run dev`. Open the Vite URL and use your browser's responsive mode to preview the home page at mobile widths. Homepage sections fade in when they enter view and replay when you return to them; the Time Machine links fade in one after the other. When scrolling stops, the section you reached eases to the center if it fits in the viewport. Scrolling away from a centered section won't pull you back. Pause and use the down arrow to go to the next section. Drag a star to turn and stretch the constellation: it trails the pointer slightly while nearby stars ease aside. Release while moving to give it a little momentum before it settles without resetting. Tap a star to open its project card, and use the X to dismiss it. Tap an activity card to flip between its faces, or swipe and use the arrow to slide cards behind the deck or bring them forward. The clock spins and the hourglass flips before the Time Machine archives slide and fade in from opposite sides.
