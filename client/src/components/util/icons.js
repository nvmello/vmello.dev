// Hand-drawn icon set. 24x24 grid, 1.75 round stroke, one soft "tint" shape
// per icon for depth. Everything is currentColor, so the theme colors it.
const tint = (shape) => shape.replace(/^<(\w+)/, '<$1 fill="currentColor" fill-opacity=".22" stroke="none"');
const icon = (lines, soft = "") => (soft ? tint(soft) : "") + lines;

export const ICONS = {
  // sections and navigation
  user: icon(
    '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.8-4 3.8-6 7.5-6s6.7 2 7.5 6"/>',
    '<circle cx="12" cy="8" r="4"/>',
  ),
  projects: icon(
    '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M9 21h6M12 17v4M9.5 8 7 10.5 9.5 13M14.5 8 17 10.5 14.5 13"/>',
    '<rect x="3" y="4" width="18" height="13" rx="2"/>',
  ),
  connect: icon(
    '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="5.5" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>',
    '<circle cx="6" cy="12" r="2.5"/>',
  ),

  // project cards
  briefcase: icon(
    '<rect x="3" y="7.5" width="18" height="12.5" rx="2"/><path d="M8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5M3 13h18M12 12v2.5"/>',
    '<path d="M3 9.5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2V13H3z"/>',
  ),
  parking: icon(
    '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9.5 16.5v-9h3.25a2.75 2.75 0 0 1 0 5.5H9.5"/>',
    '<rect x="4" y="4" width="16" height="16" rx="4"/>',
  ),
  palette: icon(
    '<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.3 0 1.900-.9 1.600-2-.4-1.500.4-2.500 1.900-2.500h2a3 3 0 0 0 3-3c0-5.200-3.800-9.500-8.500-9.500z"/><path d="M7.5 12h.01M9.500 8h.01M14 7.500h.01M17 10.500h.01" stroke-width="2.500"/>',
    '<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.3 0 1.900-.9 1.600-2-.4-1.500.4-2.500 1.900-2.500h2a3 3 0 0 0 3-3c0-5.200-3.800-9.500-8.500-9.500z"/>',
  ),
  sliders: icon(
    '<path d="M6 3v10M6 18v3M12 3v3M12 11v10M18 3v8M18 16v5"/><rect x="4" y="13" width="4" height="5" rx="1.500"/><rect x="10" y="6" width="4" height="5" rx="1.500"/><rect x="16" y="11" width="4" height="5" rx="1.500"/>',
    '<path d="M4 13h4v5H4zM10 6h4v5h-4zM16 11h4v5h-4z"/>',
  ),
  chip: icon(
    '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.500" y="9.500" width="5" height="5" rx=".5"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>',
    '<rect x="9.500" y="9.500" width="5" height="5"/>',
  ),
  code: icon('<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.500 5l-3 14"/>'),

  // actions
  download: icon('<path d="M12 3v11M7.500 10l4.500 4.500L16.500 10M4 17v1.500A2.500 2.500 0 0 0 6.500 21h11a2.500 2.500 0 0 0 2.500-2.500V17"/>'),
  external: icon(
    '<path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>',
  ),
  close: icon('<path d="M6 6l12 12M18 6 6 18"/>'),
  spinner: icon('<path d="M12 3a9 9 0 1 0 9 9"/>', '<circle cx="12" cy="12" r="9"/>'),

  mail: icon(
    '<rect x="3" y="5" width="18" height="14" rx="2.500"/><path d="m4 7.500 8 6 8-6"/>',
    '<rect x="3" y="5" width="18" height="14" rx="2.500"/>',
  ),
  check: icon('<path d="m4.500 12.500 5 5 10-11"/>'),
  chevron: icon('<path d="m6 9 6 6 6-6"/>'),
  headphones: icon(
    '<path d="M4 17v-4.500a8 8 0 0 1 16 0V17"/><rect x="3" y="14" width="5" height="7" rx="2"/><rect x="16" y="14" width="5" height="7" rx="2"/>',
    '<path d="M3 15h5v5H3zM16 15h5v5h-5z"/>',
  ),

  // workouts
  dumbbell: icon(
    '<path d="M9 12h6M2.500 12H4M20 12h1.500"/><rect x="4" y="7" width="2.500" height="10" rx="1"/><rect x="6.500" y="5" width="2.500" height="14" rx="1"/><rect x="15" y="5" width="2.500" height="14" rx="1"/><rect x="17.500" y="7" width="2.500" height="10" rx="1"/>',
    '<path d="M6.500 5H9v14H6.500zM15 5h2.500v14H15z"/>',
  ),
  rest: icon(
    // a couch potato
    '<path d="M14.500 3.500c3.500.8 5.500 4 4.500 8-1.200 5-5 9-9.500 9-3.200 0-5.500-2.300-5-5.500.4-2.600 2.300-3.400 3.500-5.500 1.500-2.700 2.800-6.800 6.500-6z"/><path d="M10.500 11.500h.01M14.500 9.500h.01" stroke-width="2.500"/><path d="M11 15c1.300.6 3 0 3.700-1.300"/>',
    '<path d="M14.500 3.500c3.500.8 5.500 4 4.500 8-1.200 5-5 9-9.500 9-3.200 0-5.500-2.300-5-5.500.4-2.600 2.300-3.400 3.500-5.500 1.500-2.700 2.800-6.800 6.500-6z"/>',
  ),
  dance: icon(
    '<circle cx="14" cy="4.500" r="2"/><path d="M4 6.500 8.500 9l4.500.5 3.500-1L20 5M13 9.500l-1 5.500 4 2.500.5 4M12 15l-3 2.500-4.500 1"/>',
  ),
  lacrosse: icon(
    '<path d="M4 20 12.500 11.500"/><path d="M12.500 11.500c-1-3 1-6.500 4-7.800 2.500-1 4.300.8 3.500 3.300-1.200 3.200-4.500 5.500-7.500 4.500z"/><path d="m14.500 7.500 3 3M17 5.500l2 2" stroke-width="1"/><circle cx="6" cy="6" r="2"/>',
    '<path d="M12.500 11.500c-1-3 1-6.500 4-7.800 2.500-1 4.300.8 3.500 3.300-1.200 3.200-4.500 5.500-7.500 4.500z"/>',
  ),
};
