const AdminForm = require('../models/AdminForm');

// Create new admission form
const createAdminForm = async (req, res) => {
  try {
    const formData = req.body;
    const newForm = new AdminForm(formData);
    await newForm.save();
    
    res.status(201).json({
      success: true,
      message: 'Admission form submitted successfully',
      data: newForm
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
      more:error

    });
  }
};

// Get all admission forms (protected)
const getAllAdminForms = async (req, res) => {
  try {
    const forms = await AdminForm.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: forms.length,
      data: forms
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get single admission form by ID (protected)
const getAdminFormById = async (req, res) => {
  try {
    const form = await AdminForm.findById(req.params.id);
    if (!form) {
      return res.status(404).json({
        success: false,
        message: 'Form not found'
      });
    }
    res.status(200).json({
      success: true,
      data: form
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update form status (protected)
const updateFormStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['New Inquiry', 'Approved', 'Rejected', 'In Progress'];
    
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status value'
      });
    }
    
    const form = await AdminForm.findByIdAndUpdate(
      req.params.id,
      { status, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );
    
    if (!form) {
      return res.status(404).json({
        success: false,
        message: 'Form not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Form status updated successfully',
      data: form
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update entire form (protected)
const updateAdminForm = async (req, res) => {
  try {
    const form = await AdminForm.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );
    
    if (!form) {
      return res.status(404).json({
        success: false,
        message: 'Form not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Form updated successfully',
      data: form
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Delete form (protected)
const deleteAdminForm = async (req, res) => {
  try {
    const form = await AdminForm.findByIdAndDelete(req.params.id);
    if (!form) {
      return res.status(404).json({
        success: false,
        message: 'Form not found'
      });
    }
    res.status(200).json({
      success: true,
      message: 'Form deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createAdminForm,
  getAllAdminForms,
  getAdminFormById,
  updateFormStatus,
  updateAdminForm,
  deleteAdminForm
};