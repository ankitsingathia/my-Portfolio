import React, { useEffect, useState, useMemo } from 'react';
import { FaGithub, FaGlobe, FaSearch } from 'react-icons/fa';
import './projects.scss';

// Project previews. The motion previews are short silent videos rather than
// GIFs -- see project_media.tsx for why.
import ProjectMedia, { MediaAsset } from './project_media';

import wanderlyWebm from '../../assets/projects/video/wanderly.webm';
import wanderlyMp4 from '../../assets/projects/video/wanderly.mp4';
import wanderlyPoster from '../../assets/projects/video/wanderly-poster.webp';
import nportImg from '../../assets/projects/nport.webp';
import ga4Img from '../../assets/projects/ga4.webp';
import codetogetherImg from '../../assets/projects/codetogether.webp';
import configtraceImg from '../../assets/projects/configtrace.webp';
import limitlockImg from '../../assets/projects/limitlock.webp';
import steelImg from '../../assets/projects/steel.webp';
import industrialsenseImg from '../../assets/projects/industrialsense.webp';
import uavImg from '../../assets/projects/uav.webp';

// Import projects data
import projectsData from '../../data/projects.json';
import { inTrack, useTrack } from '../../track';
import TrackSwitch from '../track_switch/track_switch';

// Project interface for type safety
interface Project {
  id: string;
  title: string;
  description: string;
  media: string;
  tracks: string[];
  featured: boolean;
  technologies: {
    languages: string[];
    frameworks: string[];
    libraries: string[];
  };
  tags: string[];
  links: {
    github: string;
    demo: string | null;
    demoLabel?: string;
  };
}


// Asset mapping for project previews
const mediaMap: { [key: string]: MediaAsset } = {
  codetogether: { poster: codetogetherImg },
  configtrace: { poster: configtraceImg },
  wanderly: { poster: wanderlyPoster, webm: wanderlyWebm, mp4: wanderlyMp4 },
  limitlock: { poster: limitlockImg },
  'nport-lending': { poster: nportImg },
  'ga4-analytics': { poster: ga4Img },
  'steel-peak-demand': { poster: steelImg },
  industrialsense: { poster: industrialsenseImg },
  'uav-tracking': { poster: uavImg },
};

const Projects: React.FC = () => {
  const { track } = useTrack();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  const trackProjects = useMemo(
    () => (projectsData.projects as Project[]).filter(project => inTrack(project, track)),
    [track]
  );

  // A tag or search from the other view may match nothing in this one
  useEffect(() => {
    setSelectedTag(null);
    setSearchTerm('');
  }, [track]);

  // Get all unique tags from projects
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    trackProjects.forEach(project => {
      project.tags.forEach(tag => tags.add(tag));
    });
    return Array.from(tags).sort();
  }, [trackProjects]);

  // Filter and order projects based on search term, selected tag, and featured toggle
  const filteredProjects = useMemo(() => {
    // Base filter: search + tag always apply across all projects
    let filtered = trackProjects.filter(project => {
      const query = searchTerm.toLowerCase();
      const matchesSearch =
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.languages.some(lang => lang.toLowerCase().includes(query)) ||
        project.technologies.frameworks.some(fw => fw.toLowerCase().includes(query)) ||
        project.technologies.libraries.some(lib => lib.toLowerCase().includes(query)) ||
        project.tags.some(tag => tag.toLowerCase().includes(query));

      const matchesTag = !selectedTag || project.tags.includes(selectedTag);

      return matchesSearch && matchesTag;
    });

    // When not showing all AND there is no active search or tag filter,
    // show only featured projects
    if (!showAll && !searchTerm && !selectedTag) {
      filtered = filtered.filter(p => p.featured);
    }

    // Always prioritize featured projects higher in the list
    filtered = filtered.sort((a, b) => {
      if (a.featured === b.featured) return 0;
      return a.featured ? -1 : 1;
    });

    return filtered;
  }, [trackProjects, searchTerm, selectedTag, showAll]);

  const renderTechnologies = (technologies: Project['technologies']) => {
    const allTech = [
      ...technologies.languages,
      ...technologies.frameworks,
      ...technologies.libraries
    ];

    return (
      <div className="project-technologies">
        <span className="tech-uses">Uses:</span>
        <div className="tech-items">
          {allTech.map((tech, index) => (
            <span key={index} className="tech-item">{tech}</span>
          ))}
        </div>
      </div>
    );
  };

  const renderProject = (project: Project) => {
    const media = mediaMap[project.media];

    return (
      <div key={project.id} className={`project-container ${media ? '' : 'no-media'}`}>
        {media && (
          <div className="project-media">
            <ProjectMedia media={media} title={project.title} />
          </div>
        )}
        <div className="project-content">
          <div className="project-header">
            <h3>{project.title}</h3>
            <div className="project-tags">
              {project.tags.map((tag, index) => (
                <span key={index} className="tag">{tag}</span>
              ))}
            </div>
          </div>
          <p className="project-description">{project.description}</p>
          {renderTechnologies(project.technologies)}
          <div className="project-links">
            <a href={project.links.github} target="_blank" rel="noopener noreferrer">
              <FaGithub /> See on GitHub
            </a>
            {project.links.demo && (
              <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                <FaGlobe /> {project.links.demoLabel || 'Try it out'}
              </a>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="projects-container" id="projects">
      <h2 className="section-title">Projects</h2>
      <TrackSwitch />

      <div className="projects-controls">
        <div className="search-section">
          <div className="search-bar">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search projects, technologies, or tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button 
            className={`show-all-button ${showAll ? 'active' : ''}`}
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? 'Show Featured' : 'Show All Projects'}
          </button>
        </div>
        
        <div className="filter-tags">
          <button
            className={`tag-filter ${!selectedTag ? 'active' : ''}`}
            onClick={() => setSelectedTag(null)}
          >
            All Tags
          </button>
          {allTags.map(tag => (
            <button
              key={tag}
              className={`tag-filter ${selectedTag === tag ? 'active' : ''}`}
              onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
  
      <div className="projects-display">
        {filteredProjects.length === 0 ? (
          <div className="no-results">
            No projects found matching your search criteria.
          </div>
        ) : (
          filteredProjects.map(project => renderProject(project))
        )}
      </div>
    </div>
  );
};

export default Projects;
