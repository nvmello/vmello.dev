import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useColorContext } from "../../context/ColorContext";
import Icon from "../util/Icon";
import MyIcon from "../util/MyIcon";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faAppStoreIos } from "@fortawesome/free-brands-svg-icons";
import { loadAllProjects } from "../../utils/projectParser";
import { gsap } from "gsap";

export const ProjectsShowcase = () => {
  const { colorScheme } = useColorContext();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedIndex, setExpandedIndex] = useState(null);

  useEffect(() => {
    try {
      const loadedProjects = loadAllProjects();
      setProjects(loadedProjects);
    } catch (error) {
      console.error("Failed to load projects:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleToggle = (index) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className={`text-center ${colorScheme.text}`}>
          <div className="animate-spin mb-2">
            <MyIcon icon="spinner" size="text-2xl" />
          </div>
          <p>Loading projects...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-5">
      {projects.map((project, index) => (
        <ProjectCard
          key={project.filename || project.title}
          project={project}
          index={index}
          isExpanded={expandedIndex === index}
          onToggle={() => handleToggle(index)}
        />
      ))}
    </div>
  );
};

const ProjectCardDetails = ({ project, colorScheme, accentColor }) => (
  <div className="space-y-4">
    {/* Features */}
    {project.featureList && project.featureList.length > 0 && (
      <div>
        <h4 className={`text-sm font-semibold ${colorScheme.title} mb-2`}>
          {project.type === "experience"
            ? "Key Responsibilities:"
            : "Key Features:"}
        </h4>
        <ul className={`text-sm ${colorScheme.text} space-y-1`}>
          {project.featureList.map((feature, i) => (
            <li key={i} className="flex items-start">
              <Icon
                name="check"
                className="text-xs mr-2 mt-1 shrink-0"
                style={{ color: accentColor }}
              />
              {feature}
            </li>
          ))}
        </ul>
      </div>
    )}
  </div>
);

const ProjectCardSummary = ({ project, colorScheme }) => (
  <div className="space-y-3">
    {/* Tech Stack */}
    {project.techStack && project.techStack.length > 0 && (
      <div>
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className={`px-2 py-1 text-xs rounded-md font-medium ${colorScheme.techPill}`}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    )}

    {/* Links */}
    {project.linkList && Object.keys(project.linkList).length > 0 && (
      <div className="flex flex-wrap gap-3 pt-2">
        {project.linkList.github && (
          <a
            href={project.linkList.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${colorScheme.linkBtn}`}
          >
            <FontAwesomeIcon icon={faGithub} />
            <span>Code</span>
          </a>
        )}
        {project.linkList["live demo"] && (
          <a
            href={project.linkList["live demo"]}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${colorScheme.linkBtn}`}
          >
            <MyIcon icon="external" size="text-xs" />
            <span>Live Demo</span>
          </a>
        )}
        {project.linkList.website && (
          <a
            href={project.linkList.website}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${colorScheme.linkBtn}`}
          >
            <MyIcon icon="external" size="text-xs" />
            <span>Website</span>
          </a>
        )}
        {project.linkList["app store"] && (
          <a
            href={project.linkList["app store"]}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${colorScheme.linkBtn}`}
          >
            <FontAwesomeIcon icon={faAppStoreIos} />
            <span>App Store</span>
          </a>
        )}
      </div>
    )}
  </div>
);

// Status colors the dot only; the label stays neutral.
const statusDot = (status = "") => {
  if (/live|current/i.test(status)) return "bg-emerald-500";
  if (/develop/i.test(status)) return "bg-amber-400";
  return "bg-gray-500";
};

const ProjectCard = ({ project, index, isExpanded, onToggle }) => {
  const { colorScheme } = useColorContext();
  const accentColor = colorScheme.accent.replace("text-[", "").replace("]", "");
  const cardRef = useRef(null);
  const detailsRef = useRef(null);
  const chevronRef = useRef(null);

  const hasDetails = project.featureList?.length > 0;

  // GSAP accordion animation
  useEffect(() => {
    if (!detailsRef.current) return;

    if (isExpanded) {
      gsap.set(detailsRef.current, { display: "block" });
      gsap.fromTo(
        detailsRef.current,
        { height: 0, opacity: 0 },
        {
          height: "auto",
          opacity: 1,
          duration: 0.4,
          ease: "power2.out",
          onComplete: () => {
            const card = cardRef.current;
            if (!card || window.innerWidth >= 768) return;
            const NAV_OFFSET = 80; // fixed navbar (h-16) + breathing room
            const rect = card.getBoundingClientRect();
            if (rect.height <= window.innerHeight - NAV_OFFSET) {
              card.scrollIntoView({ behavior: "smooth", block: "center" });
            } else {
              // Card is taller than the viewport: centering would push its
              // title above the fold under the fixed nav. Pin the top instead.
              window.scrollTo({
                top: window.scrollY + rect.top - NAV_OFFSET,
                behavior: "smooth",
              });
            }
          },
        }
      );
    } else {
      gsap.to(detailsRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
          if (detailsRef.current) {
            gsap.set(detailsRef.current, { display: "none" });
          }
        },
      });
    }
  }, [isExpanded]);

  useEffect(() => {
    if (!chevronRef.current) return;
    gsap.to(chevronRef.current, {
      rotation: isExpanded ? 180 : 0,
      duration: 0.3,
      ease: "power2.inOut",
    });
  }, [isExpanded]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`
        relative rounded-xl border-2 p-5 sm:p-6 transition-[border-color,box-shadow] duration-300
        ${colorScheme.border} ${colorScheme.borderHover} ${colorScheme.bgSubtle}
        group
      `}
    >
      <div className="flex flex-col h-full">
        <div>
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg border ${colorScheme.border}`}>
                <MyIcon
                  icon={project.icon || "code"}
                  size={`text-xl ${colorScheme.title}`}
                />
              </div>
              <div>
                <h3
                  className={`text-xl font-bold ${colorScheme.title} transition-colors`}
                >
                  {project.title}
                </h3>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
                  <span
                    className={`flex items-center gap-1.5 text-xs font-medium ${colorScheme.text}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full ${statusDot(project.status)}`}
                    />
                    {project.status}
                  </span>
                  {project.type === "experience" && (
                    <span
                      className={`text-xs px-2 py-1 rounded-full font-medium ${colorScheme.typeBadge}`}
                    >
                      Work Experience
                    </span>
                  )}
                </div>
                {project.duration && (
                  <p
                    data-testid="duration"
                    className={`text-xs font-mono mt-1 ${colorScheme.text}`}
                  >
                    {project.duration}
                  </p>
                )}
              </div>
            </div>
          </div>

          <p className={`${colorScheme.text} mb-4 leading-relaxed`}>
            {project.description}
          </p>
        </div>

        <ProjectCardSummary project={project} colorScheme={colorScheme} />

        {hasDetails && (
          <>
            <button
              type="button"
              onClick={onToggle}
              aria-expanded={isExpanded}
              className={`mt-4 !p-0 w-fit flex items-center gap-1.5 !text-xs font-mono ${colorScheme.text} ${colorScheme.hover}`}
            >
              {isExpanded ? "Less" : "Details"}
              <span ref={chevronRef} className="inline-flex">
                <Icon name="chevron" className="text-sm" />
              </span>
            </button>
            <div
              ref={detailsRef}
              className="overflow-hidden"
              style={{ height: 0, opacity: 0, display: "none" }}
            >
              <div className="pt-4">
                <ProjectCardDetails
                  project={project}
                  colorScheme={colorScheme}
                  accentColor={accentColor}
                />
              </div>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
};

export default ProjectsShowcase;
