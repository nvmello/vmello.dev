import PropTypes from "prop-types";

// Line wordmark: N with full stems, an outlined V, and an M, on a shared
// cap line and baseline. Strokes follow the text color in both themes.
const NvmLogo = ({ className }) => (
  <svg
    viewBox="8 8 626 314"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="NVM"
    fill="none"
    stroke="currentColor"
    strokeWidth="18"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path data-letter="n" d="M24 306V24L186 306V24" />
    <path data-letter="v" d="M232 24H262L330 214L398 24H428L330 306Z" />
    <path data-letter="m" d="M472 306V24L545 170L618 24V306" />
  </svg>
);

NvmLogo.propTypes = {
  className: PropTypes.string,
};

export default NvmLogo;
