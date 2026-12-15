import React from "react";
import PropTypes from "prop-types";
import { ICONS } from "./icons";

// Sized in em, so Tailwind text-* classes control it.
const Icon = ({ name, className = "", ...props }) => (
  <svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    className={`shrink-0 ${className}`}
    {...props}
    dangerouslySetInnerHTML={{ __html: ICONS[name] }}
  />
);

Icon.propTypes = {
  name: PropTypes.string.isRequired,
  className: PropTypes.string,
};

export default Icon;
