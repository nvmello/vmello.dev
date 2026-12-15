import PropTypes from "prop-types";
import { useColorContext } from "../../context/ColorContext";

// Logo traced from the approved 1024px artwork (potrace), unmodified. The
// white shapes follow the text color; the green slash follows the theme
// accent (green in dark, sage in light). Path units are 1/10 px, y up.
const WHITE = "M2840 6206 c-136 -29 -246 -85 -356 -182 l-63 -55 -3 98 -3 98 -150 0 -150 0 -3 -1072 -2 -1073 155 0 155 0 0 706 c0 778 -1 767 63 889 47 90 155 194 247 237 102 48 168 63 280 62 162 -2 302 -64 412 -184 63 -67 97 -131 276 -515 166 -356 371 -794 452 -967 49 -102 91 -196 95 -207 6 -20 13 -21 164 -21 l157 0 61 133 c34 72 146 314 251 537 481 1027 459 984 544 1067 57 55 148 109 228 135 91 29 249 29 340 -1 190 -61 336 -215 385 -406 13 -50 15 -166 15 -762 l0 -703 155 0 155 0 0 708 c0 773 -1 762 59 880 46 90 103 155 186 211 99 66 191 95 305 95 166 1 284 -48 403 -165 84 -83 134 -172 156 -277 7 -36 11 -277 11 -752 l0 -700 155 0 155 0 0 684 c0 438 -4 713 -11 763 -39 279 -199 514 -440 647 -258 142 -579 142 -838 0 -89 -49 -191 -133 -247 -202 l-46 -58 -107 106 c-117 116 -202 171 -331 214 -318 106 -660 30 -898 -198 -104 -99 -144 -166 -311 -523 -87 -186 -233 -497 -324 -692 l-165 -353 -21 40 c-12 23 -65 137 -119 254 -293 632 -489 1049 -518 1098 -105 179 -305 331 -514 390 -96 28 -304 36 -400 16z";
const SLASH = "M5700 5674 c-25 -9 -61 -27 -80 -41 -82 -60 -101 -93 -289 -501 -65 -141 -151 -324 -190 -406 -39 -82 -71 -150 -71 -151 0 -2 -56 -123 -125 -270 -69 -147 -125 -271 -125 -276 0 -6 61 -8 151 -7 l150 3 98 210 c54 116 171 368 261 560 89 193 216 463 280 600 64 138 120 261 124 273 7 21 5 22 -66 22 -40 -1 -93 -8 -118 -16z";

const NvmLogo = ({ className }) => {
  const { colorScheme } = useColorContext();
  const accent = colorScheme.accent.replace("text-[", "").replace("]", "");

  return (
    <svg
      viewBox="205 396 614 232"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="NVM"
    >
      <g transform="translate(0 1024) scale(0.1 -0.1)">
        <path d={WHITE} fill="currentColor" />
        <path data-logo-accent d={SLASH} fill={accent} />
      </g>
    </svg>
  );
};

NvmLogo.propTypes = {
  className: PropTypes.string,
};

export default NvmLogo;
