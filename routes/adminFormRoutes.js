const express = require('express');
const AdminForm = require('../models/AdminForm');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Create new admission form - SIMPLE VERSION
router.post('/', async (req, res) => {
  try {
    console.log('Received form data:', req.body);
    
    const formData = new AdminForm(req.body);
    await formData.save();
    
    res.status(201).json({
      success: true,
      message: 'Admission form submitted successfully',
      data: formData
    });
  } catch (error) {
    console.error('Error saving form:', error);
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// Get all forms (protected)
router.get('/', authMiddleware, async (req, res) => {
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
});

// Get single form (protected)
router.get('/:id', authMiddleware, async (req, res) => {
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
});

// Update form status (protected)
router.put('/:id/status', authMiddleware, async (req, res) => {
  try {
    const { status } = req.body;
    const form = await AdminForm.findByIdAndUpdate(
      req.params.id,
      { status, updatedAt: Date.now() },
      { new: true }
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
});

// Update form (protected)
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const form = await AdminForm.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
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
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Delete form (protected)
router.delete('/:id', authMiddleware, async (req, res) => {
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
});

module.exports = router;