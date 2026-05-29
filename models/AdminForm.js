const mongoose = require('mongoose');

const adminFormSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: [true, 'Full name is required'],
    trim: true
  },
  dateOfBirth: {
    type: Date,
    required: [true, 'Date of birth is required']
  },
  gender: {
    type: String,
    required: [true, 'Gender is required'],
    enum: ['Male', 'Female', 'Other']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    lowercase: true,
    trim: true
  },
  phoneNumber: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true
  },
  fatherName: {
    type: String,
    required: [true, 'Father name is required'],
    trim: true
  },
  motherName: {
    type: String,
    required: [true, 'Mother name is required'],
    trim: true
  },
  currentClass: {
    type: String,
    required: [true, 'Current class is required'],
    trim: true
  },
  desiredCourse: {
    type: String,
    required: [true, 'Desired course is required'],
    trim: true
  },
  previousSchoolName: {
    type: String,
    required: [true, 'Previous school name is required'],
    trim: true
  },
  lastExamPercentage: {
    type: Number,
    required: [true, 'Last exam percentage is required'],
    min: 0,
    max: 100
  },
  address: {
    type: String,
    required: [true, 'Address is required'],
    trim: true
  },
  city: {
    type: String,
    required: [true, 'City is required'],
    trim: true
  },
  state: {
    type: String,
    required: [true, 'State is required'],
    trim: true
  },
  pincode: {
    type: String,
    required: [true, 'Pincode is required'],
    trim: true
  },
  status: {
    type: String,
    enum: ['New Inquiry', 'Approved', 'Rejected', 'In Progress'],
    default: 'New Inquiry'
  }
}, {
  timestamps: true  // This automatically adds createdAt and updatedAt
});

module.exports = mongoose.model('AdminForm', adminFormSchema);