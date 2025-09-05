const Project = require("../models/Project");
const Template = require("../models/Template");

// Create or update project when user views a template
exports.createOrUpdateProject = async (req, res) => {
  try {
    const { templateId } = req.body;
    const userId = req.user.id;

    // Check if template exists
    const template = await Template.findById(templateId);
    if (!template) {
      return res.status(404).json({ message: "Template not found" });
    }

    // Check if project already exists for this user and template
    let project = await Project.findOne({ userId, templateId });

    if (project) {
      // Update existing project
      project.lastAccessed = new Date();
      project.status = "viewed";
      await project.save();
    } else {
      // Create new project
      project = new Project({
        userId,
        templateId,
        title: template.title,
        category: template.category,
        size: template.size,
        theme: template.theme,
        status: "viewed"
      });
      await project.save();
    }

    res.json(project);
  } catch (error) {
    console.error("Error creating/updating project:", error);
    res.status(500).send("Server error");
  }
};

// Get user's projects
exports.getUserProjects = async (req, res) => {
  try {
    const userId = req.user.id;
    const projects = await Project.find({ userId })
      .populate('templateId', 'title imagePath glbPath category size theme')
      .sort({ lastAccessed: -1 });

    res.json(projects);
  } catch (error) {
    console.error("Error getting user projects:", error);
    res.status(500).send("Server error");
  }
};

// Update project status and design data
exports.updateProject = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { status, designData, title } = req.body;
    const userId = req.user.id;

    const project = await Project.findOne({ _id: projectId, userId });
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    if (status) project.status = status;
    if (designData) project.designData = designData;
    if (title) project.title = title;
    
    project.lastAccessed = new Date();
    await project.save();

    res.json(project);
  } catch (error) {
    console.error("Error updating project:", error);
    res.status(500).send("Server error");
  }
};

// Delete project
exports.deleteProject = async (req, res) => {
  try {
    const { projectId } = req.params;
    const userId = req.user.id;

    const project = await Project.findOneAndDelete({ _id: projectId, userId });
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.json({ message: "Project deleted successfully" });
  } catch (error) {
    console.error("Error deleting project:", error);
    res.status(500).send("Server error");
  }
}; 