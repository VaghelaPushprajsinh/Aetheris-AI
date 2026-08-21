import express from 'express';
import { StorageService } from '../services/storageService.js';

const router = express.Router();

router.get('/', (req, res) => {
  const projects = StorageService.getProjects();
  res.json({ projects });
});

router.post('/', (req, res) => {
  const { name, description, instructions } = req.body;
  if (!name) return res.status(400).json({ error: 'Project name is required' });

  const project = StorageService.createProject({ name, description, instructions });
  res.status(201).json(project);
});

router.get('/:id', (req, res) => {
  const proj = StorageService.getProjectById(req.params.id);
  if (!proj) return res.status(404).json({ error: 'Project not found' });
  res.json(proj);
});

router.patch('/:id', (req, res) => {
  const updated = StorageService.updateProject(req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: 'Project not found' });
  res.json(updated);
});

router.delete('/:id', (req, res) => {
  const ok = StorageService.deleteProject(req.params.id);
  if (!ok) return res.status(404).json({ error: 'Project not found' });
  res.json({ success: true });
});

export default router;
