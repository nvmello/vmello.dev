import { useId } from "react";
import PropTypes from "prop-types";
import { useColorContext } from "../../context/ColorContext";

// Hairline N-V-M mark. Strokes follow the text color; the single accent point
// at the M's peak follows the theme accent (green in dark, sage in light).
// Coordinates are traced from the 1024px source artwork.
const NvmLogo = ({ className }) => {
  const { colorScheme } = useColorContext();
  const accent = colorScheme.accent.replace("text-[", "").replace("]", "");
  const glow = useId();

  return (
    <svg
      viewBox="205 335 610 350"
      className={`fill-current ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="NVM"
    >
      <defs>
        <radialGradient id={glow}>
          <stop offset="0" stopColor={accent} stopOpacity="0.55" />
          <stop offset="1" stopColor={accent} stopOpacity="0" />
        </radialGradient>
      </defs>
      <path
        d="M231 668L231 355L418 668L418 355M418 355L512 512L603 355L697 512L793 355L793 668M425 518L512 665L606 515"
        fill="none"
        stroke="currentColor"
        strokeWidth="14"
        strokeLinejoin="round"
      />
      <circle cx="603" cy="355" r="52" fill={`url(#${glow})`} />
      <circle data-logo-dot cx="603" cy="355" r="15" fill={accent} />
    </svg>
  );
};

NvmLogo.propTypes = {
  className: PropTypes.string,
};

export default NvmLogo;
