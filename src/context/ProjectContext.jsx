import React, { createContext, useContext, useState, useEffect } from 'react';
import { ApiService } from '../services/api';

const ProjectContext = createContext();

export function ProjectProvider({ children }) {
  const [projects, setProjects] = useState([]);
  const [activeProjectId, setActiveProjectId] = useState(null);
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const res = await ApiService.getProjects();
      if (res.projects) {
        setProjects(res.projects);
      }
    } catch (err) {
      console.warn('[ProjectContext] Failed to fetch projects:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const activeProject = projects.find(p => p.id === activeProjectId) || null;

  const createProject = async (data) => {
    try {
      const res = await ApiService.createProject(data);
      if (res.id) {
        setProjects(prev => [...prev, res]);
        setActiveProjectId(res.id);
        return res;
      }
    } catch (err) {
      console.error('[ProjectContext] Create project error:', err);
    }
  };

  const deleteProject = async (id) => {
    try {
      await ApiService.deleteProject(id);
      setProjects(prev => prev.filter(p => p.id !== id));
      if (activeProjectId === id) setActiveProjectId(null);
    } catch (err) {
      console.error('[ProjectContext] Delete project error:', err);
    }
  };

  return (
    <ProjectContext.Provider value={{
      projects,
      activeProjectId,
      setActiveProjectId,
      activeProject,
      projectModalOpen,
      setProjectModalOpen,
      createProject,
      deleteProject,
      refreshProjects: fetchProjects,
      loading
    }}>
      {children}
    </ProjectContext.Provider>
  );
}

export function useProject() {
  const context = useContext(ProjectContext);
  if (!context) throw new Error('useProject must be used within ProjectProvider');
  return context;
}
