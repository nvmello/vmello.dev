import PropTypes from "prop-types";

// Line wordmark, the approved broken-line NVM drawing with its geometry
// evened out: one stroke weight, round ends and joins, and shared cap line
// (y 366) and baseline (y 657). Coordinates are the 1024px artwork's.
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
    <path d="M285 607L237 657V365L415 657V537" />
    {/* V outline with the M running off its right arm */}
    <path d="M432 367H369L511 657L600 477L657 577L787 365V657L737 607V515" />
    {/* V's inner line */}
    <path d="M432 367L511 555L590 367H656" />
  </svg>
);

NvmLogo.propTypes = {
  className: PropTypes.string,
};

export default NvmLogo;
