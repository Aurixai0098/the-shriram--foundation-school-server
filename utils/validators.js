const { body, param, query, validationResult } = require('express-validator');

// Validation rules for Admin Form
const validateAdminForm = [
  body('fullName')
    .notEmpty().withMessage('Full name is required')
    .trim()
    .isLength({ min: 3, max: 100 }).withMessage('Full name must be between 3 and 100 characters'),
  
  body('dateOfBirth')
    .notEmpty().withMessage('Date of birth is required')
    .isISO8601().withMessage('Invalid date format')
    .custom((value) => {
      const age = Math.floor((new Date() - new Date(value)) / (365.25 * 24 * 60 * 60 * 1000));
      if (age < 5 || age > 100) {
        throw new Error('Age must be between 5 and 100 years');
      }
      return true;
    }),
  
  body('gender')
    .notEmpty().withMessage('Gender is required')
    .isIn(['Male', 'Female', 'Other']).withMessage('Gender must be Male, Female, or Other'),
  
  body('email')
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please enter a valid email')
    .normalizeEmail(),
  
  body('phoneNumber')
    .notEmpty().withMessage('Phone number is required')
    .matches(/^[0-9]{10}$/).withMessage('Phone number must be 10 digits'),
  
  body('fatherName')
    .notEmpty().withMessage('Father name is required')
    .trim()
    .isLength({ min: 3, max: 100 }).withMessage('Father name must be between 3 and 100 characters'),
  
  body('motherName')
    .notEmpty().withMessage('Mother name is required')
    .trim()
    .isLength({ min: 3, max: 100 }).withMessage('Mother name must be between 3 and 100 characters'),
  
  body('currentClass')
    .notEmpty().withMessage('Current class is required')
    .trim(),
  
  body('desiredCourse')
    .notEmpty().withMessage('Desired course is required')
    .trim(),
  
  body('previousSchoolName')
    .notEmpty().withMessage('Previous school name is required')
    .trim(),
  
  body('lastExamPercentage')
    .notEmpty().withMessage('Last exam percentage is required')
    .isFloat({ min: 0, max: 100 }).withMessage('Percentage must be between 0 and 100'),
  
  body('address')
    .notEmpty().withMessage('Address is required')
    .trim()
    .isLength({ min: 10, max: 500 }).withMessage('Address must be between 10 and 500 characters'),
  
  body('city')
    .notEmpty().withMessage('City is required')
    .trim()
    .isAlpha('en-US', { ignore: ' ' }).withMessage('City name should only contain letters'),
  
  body('state')
    .notEmpty().withMessage('State is required')
    .trim(),
  
  body('pincode')
    .notEmpty().withMessage('Pincode is required')
    .matches(/^[0-9]{6}$/).withMessage('Pincode must be 6 digits')
];

// Validation rules for Contact Form
const validateContact = [
  body('fullName')
    .notEmpty().withMessage('Full name is required')
    .trim()
    .isLength({ min: 3, max: 100 }).withMessage('Full name must be between 3 and 100 characters'),
  
  body('email')
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please enter a valid email')
    .normalizeEmail(),
  
  body('phoneNumber')
    .notEmpty().withMessage('Phone number is required')
    .matches(/^[0-9]{10}$/).withMessage('Phone number must be 10 digits'),
  
  body('subject')
    .notEmpty().withMessage('Subject is required')
    .trim()
    .isLength({ min: 3, max: 200 }).withMessage('Subject must be between 3 and 200 characters'),
  
  body('message')
    .notEmpty().withMessage('Message is required')
    .trim()
    .isLength({ min: 10, max: 1000 }).withMessage('Message must be between 10 and 1000 characters')
];

// Validation rules for Login
const validateLogin = [
  body('email')
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please enter a valid email')
    .normalizeEmail(),
  
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
];

// Validation rules for Image Upload
const validateImageUpload = [
  body('category')
    .notEmpty().withMessage('Category is required')
    .trim()
    .isLength({ min: 2, max: 50 }).withMessage('Category must be between 2 and 50 characters'),
  
  body('title')
    .notEmpty().withMessage('Title is required')
    .trim()
    .isLength({ min: 3, max: 200 }).withMessage('Title must be between 3 and 200 characters'),
  
  body('description')
    .notEmpty().withMessage('Description is required')
    .trim()
    .isLength({ min: 10, max: 500 }).withMessage('Description must be between 10 and 500 characters'),
  
  body('tags')
    .notEmpty().withMessage('Tags are required')
    .custom((value) => {
      if (typeof value === 'string') {
        const tags = value.split(',').map(tag => tag.trim());
        if (tags.length < 1) {
          throw new Error('At least one tag is required');
        }
      } else if (Array.isArray(value)) {
        if (value.length < 1) {
          throw new Error('At least one tag is required');
        }
      }
      return true;
    })
];

// Validation rules for Form Status Update
const validateStatusUpdate = [
  body('status')
    .notEmpty().withMessage('Status is required')
    .isIn(['New Inquiry', 'Approved', 'Rejected', 'In Progress'])
    .withMessage('Invalid status value')
];

// Validation rules for ID parameter
const validateIdParam = [
  param('id')
    .notEmpty().withMessage('ID is required')
    .isMongoId().withMessage('Invalid ID format')
];

// Middleware to handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map(err => ({
        field: err.param,
        message: err.msg
      }))
    });
  }
  next();
};

// Validation rules for Image Update
const validateImageUpdate = [
  body('category')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 }).withMessage('Category must be between 2 and 50 characters'),
  
  body('title')
    .optional()
    .trim()
    .isLength({ min: 3, max: 200 }).withMessage('Title must be between 3 and 200 characters'),
  
  body('description')
    .optional()
    .trim()
    .isLength({ min: 10, max: 500 }).withMessage('Description must be between 10 and 500 characters'),
  
  body('tags')
    .optional()
    .custom((value) => {
      if (typeof value === 'string') {
        const tags = value.split(',').map(tag => tag.trim());
        if (tags.length < 1) {
          throw new Error('At least one tag is required');
        }
      } else if (Array.isArray(value)) {
        if (value.length < 1) {
          throw new Error('At least one tag is required');
        }
      }
      return true;
    })
];

// Validation rules for Admin Form Update (partial update)
const validateAdminFormUpdate = [
  body('fullName')
    .optional()
    .trim()
    .isLength({ min: 3, max: 100 }).withMessage('Full name must be between 3 and 100 characters'),
  
  body('dateOfBirth')
    .optional()
    .isISO8601().withMessage('Invalid date format')
    .custom((value) => {
      const age = Math.floor((new Date() - new Date(value)) / (365.25 * 24 * 60 * 60 * 1000));
      if (age < 5 || age > 100) {
        throw new Error('Age must be between 5 and 100 years');
      }
      return true;
    }),
  
  body('gender')
    .optional()
    .isIn(['Male', 'Female', 'Other']).withMessage('Gender must be Male, Female, or Other'),
  
  body('email')
    .optional()
    .isEmail().withMessage('Please enter a valid email')
    .normalizeEmail(),
  
  body('phoneNumber')
    .optional()
    .matches(/^[0-9]{10}$/).withMessage('Phone number must be 10 digits'),
  
  body('fatherName')
    .optional()
    .trim()
    .isLength({ min: 3, max: 100 }).withMessage('Father name must be between 3 and 100 characters'),
  
  body('motherName')
    .optional()
    .trim()
    .isLength({ min: 3, max: 100 }).withMessage('Mother name must be between 3 and 100 characters'),
  
  body('currentClass')
    .optional()
    .trim(),
  
  body('desiredCourse')
    .optional()
    .trim(),
  
  body('previousSchoolName')
    .optional()
    .trim(),
  
  body('lastExamPercentage')
    .optional()
    .isFloat({ min: 0, max: 100 }).withMessage('Percentage must be between 0 and 100'),
  
  body('address')
    .optional()
    .trim()
    .isLength({ min: 10, max: 500 }).withMessage('Address must be between 10 and 500 characters'),
  
  body('city')
    .optional()
    .trim()
    .isAlpha('en-US', { ignore: ' ' }).withMessage('City name should only contain letters'),
  
  body('state')
    .optional()
    .trim(),
  
  body('pincode')
    .optional()
    .matches(/^[0-9]{6}$/).withMessage('Pincode must be 6 digits')
];

module.exports = {
  validateAdminForm,
  validateContact,
  validateLogin,
  validateImageUpload,
  validateStatusUpdate,
  validateIdParam,
  validateImageUpdate,
  validateAdminFormUpdate,
  handleValidationErrors
};