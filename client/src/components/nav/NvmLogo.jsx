import { useId } from "react";
import PropTypes from "prop-types";
import { useColorContext } from "../../context/ColorContext";

// Rounded monoline "nvm" wordmark. Letters follow the text color; the right
// stroke of the v is the single accent and follows the theme (green in dark,
// sage in light). The v is clipped flat to the x-height like the n and m.
const NvmLogo = ({ className }) => {
  const { colorScheme } = useColorContext();
  const accent = colorScheme.accent.replace("text-[", "").replace("]", "");
  const clip = useId();
  const arch = (x) => `M${x} 100V36C${x} 18 ${x + 11} 7 ${x + 20} 7C${x + 33} 7 ${x + 40} 18 ${x + 40} 36V100`;

  return (
    <svg
      viewBox="0 0 226 100"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="NVM"
      fill="none"
      strokeWidth="14"
    >
      <defs>
        <clipPath id={clip}>
          <rect x="0" y="0" width="226" height="100" />
        </clipPath>
      </defs>
      <path data-letter="n" d={`${arch(7)}`} stroke="currentColor" />
      <g data-letter="v" clipPath={`url(#${clip})`}>
        <path d="M65.5 -10L95.5 110" stroke="currentColor" />
        <path data-logo-accent d="M120.5 -10L95.5 110" stroke={accent} />
      </g>
      <path data-letter="m" d={`${arch(139)}M179 36C179 18 190 7 199 7C212 7 219 18 219 36V100`} stroke="currentColor" />
    </svg>
  );
};

NvmLogo.propTypes = {
  className: PropTypes.string,
};

export default NvmLogo;
