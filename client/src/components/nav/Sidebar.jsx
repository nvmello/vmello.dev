import React, { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { useColorContext } from "../../context/ColorContext";
import Icon from "../util/Icon";
import NvmLogo from "./NvmLogo";
import MusicHistory from "./MusicHistory";
import WorkoutData from "./WorkoutData";

const sections = [
  { id: "about", label: "About", icon: "user" },
  { id: "projects", label: "Projects", icon: "projects" },
  { id: "connect", label: "Connect", icon: "connect" },
];

// The section crossing the upper third of the viewport is the current one.
const useActiveSection = () => {
  const [active, setActive] = useState(sections[0].id);
  useLenis(() => {
    const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
    const current = sections.filter(
      ({ id }) => document.getElementById(id)?.getBoundingClientRect().top < window.innerHeight / 3,
    );
    setActive(atEnd ? sections.at(-1).id : (current.at(-1) ?? sections[0]).id);
  });
  return active;
};

// Desktop left rail: identity, navigation and the live widgets.
const Sidebar = () => {
  const { colorScheme, changeTheme } = useColorContext();
  const active = useActiveSection();
  const lenis = useLenis();

  useEffect(() => {
    if (window.location.hash) lenis?.scrollTo(window.location.hash, { offset: -48 });
  }, [lenis]);

  const goTo = (e, id) => {
    e.preventDefault();
    window.history.replaceState(null, "", `#${id}`);
    lenis?.scrollTo(`#${id}`, { offset: -48 });
  };

  return (
    <aside className="sticky top-0 h-screen overflow-y-auto flex flex-col justify-between gap-8 py-12">
      <div className="space-y-10">
        <div className="space-y-4">
          <div className={`w-fit cursor-pointer ${colorScheme.logo} ${colorScheme.hover}`} onClick={changeTheme}>
            <NvmLogo className="h-14 w-14" />
          </div>
          <div>
            <p className={`font-heading text-2xl font-medium ${colorScheme.title}`}>Nick Morello</p>
            <p className={`text-sm ${colorScheme.text}`}>Software Engineer</p>
          </div>
        </div>

        <nav className="space-y-1">
          {sections.map(({ id, label, icon }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => goTo(e, id)}
              aria-current={active === id ? "true" : undefined}
              className={`flex items-center gap-3 py-2 font-mono text-sm ${colorScheme.hover} ${
                active === id ? colorScheme.accent : colorScheme.text
              }`}
            >
              <Icon name={icon} className="text-lg" />
              {label}
            </a>
          ))}
        </nav>

        {/* live data */}
        <div className={`flex flex-col items-start gap-4 text-sm ${colorScheme.title}`}>
          <div className="-mx-4">
            <MusicHistory />
          </div>
          <div className="-mx-3">
            <WorkoutData />
          </div>
        </div>
      </div>

      <div className={`flex items-center gap-5 text-xl ${colorScheme.text}`}>
        <a href="https://github.com/nvmello" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={colorScheme.hover}>
          <FontAwesomeIcon icon={faGithub} />
        </a>
        <a href="https://www.linkedin.com/in/nvmello/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={colorScheme.hover}>
          <FontAwesomeIcon icon={faLinkedin} />
        </a>
        <a href="mailto:nicholas@vmello.dev" aria-label="Email" className={colorScheme.hover}>
          <Icon name="mail" />
        </a>
      </div>
    </aside>
  );
};

export default Sidebar;
