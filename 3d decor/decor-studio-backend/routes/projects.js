const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');
const { authenticate } = require('../middleware/auth');

// Create or update project when viewing template
router.post('/create', authenticate, projectController.createOrUpdateProject);

// Get user's projects
router.get('/user', authenticate, projectController.getUserProjects);

// Update project
router.put('/:projectId', authenticate, projectController.updateProject);

// Delete project
router.delete('/:projectId', authenticate, projectController.deleteProject);

module.exports = router; 