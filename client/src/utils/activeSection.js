// Pure so it can be tested: which sidebar section is current.
// tops: each section's getBoundingClientRect().top, in page order.
// A section counts once it reaches the reading line near the top of the
// window. The line is capped in pixels, not a share of the window height:
// on a tall window a short About section would otherwise already be past
// it at scroll 0, leaving Projects permanently highlighted.
export const READING_LINE = 160;

export const pickActiveSection = (tops, { atEnd = false } = {}) => {
  if (atEnd) return tops.length - 1;
  let current = 0;
  tops.forEach((top, i) => {
    if (top < READING_LINE) current = i;
  });
  return current;
};
