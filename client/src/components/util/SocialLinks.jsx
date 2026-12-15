import React from "react";
import PropTypes from "prop-types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { useColorContext } from "../../context/ColorContext";
import Icon from "./Icon";

const links = [
  { label: "GitHub", href: "https://github.com/nvmello", glyph: <FontAwesomeIcon icon={faGithub} /> },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nvmello/", glyph: <FontAwesomeIcon icon={faLinkedin} /> },
  { label: "Email", href: "mailto:nicholas@vmello.dev", glyph: <Icon name="mail" /> },
];

const SocialLinks = ({ className = "" }) => {
  const { colorScheme } = useColorContext();

  return (
    <div className={`flex items-center gap-5 text-xl ${colorScheme.text} ${className}`}>
      {links.map(({ label, href, glyph }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={`inline-flex ${colorScheme.hover}`}>
          {glyph}
        </a>
      ))}
    </div>
  );
};

SocialLinks.propTypes = { className: PropTypes.string };

export default SocialLinks;
