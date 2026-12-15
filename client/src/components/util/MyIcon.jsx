import React, { useState } from "react";
import PropTypes from "prop-types";
import { useColorContext } from "../../context/ColorContext";
import Icon from "./Icon";

const MyIcon = ({
  icon,
  link,
  size = "text-xl",
  className = "",
  onClick,
  ...props
}) => {
  const { colorScheme } = useColorContext();
  const [isHovered, setIsHovered] = useState(false);

  // Base styles that will be applied to the icon container
  const containerClasses = `
    inline-flex 
    items-center 
    justify-center 
    transition-all 
    duration-300 
    ease-in-out
    ${className}
  `.trim();

  const iconClasses = `${size} transition-colors duration-300`;

  const Element = link ? "a" : "span";

  return (
    <Element
      href={link}
      className={containerClasses}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        color: isHovered
          ? colorScheme.duotonePresets?.hoverPrimary || "#FFFFFF"
          : colorScheme.duotonePresets?.primary || colorScheme.text,
      }}
      {...props}
    >
      <Icon name={icon} className={iconClasses} />
    </Element>
  );
};

MyIcon.propTypes = {
  icon: PropTypes.string.isRequired,
  link: PropTypes.string,
  size: PropTypes.string,
  className: PropTypes.string,
  onClick: PropTypes.func,
};

export default MyIcon;
