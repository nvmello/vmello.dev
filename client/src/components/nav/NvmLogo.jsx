import PropTypes from "prop-types";

// Line wordmark, the approved broken-line NVM drawing with its geometry
// evened out: one stroke weight, round ends and joins, and shared cap line
// (y 366) and baseline (y 656), and every diagonal at one 2:1 slope (or 45
// degrees for the foot) so parallel strokes keep a constant gap. Coordinates are the 1024px artwork's.
// Strokes follow the text color in both themes.
const NvmLogo = ({ className }) => (
  <svg
    viewBox="224 354 576 314"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="NVM"
    fill="none"
    stroke="currentColor"
    strokeWidth="14"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* N: stub foot, stem, long diagonal, short stem */}
    <path d="M287 606L237 656V366L382 656V537" />
    {/* V outline with the M running off its right arm */}
    <path d="M430 366H367L512 656L601 477L666 607L787 366V656L737 606V537" />
    {/* V's inner line */}
    <path d="M430 366L512 530L594 366H657" />
  </svg>
);

NvmLogo.propTypes = {
  className: PropTypes.string,
};

export default NvmLogo;
