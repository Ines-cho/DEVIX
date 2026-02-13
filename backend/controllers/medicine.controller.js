const Medicine = require('../models/medicine.model');
const Task = require('../models/task.model');

// @desc    Get all medicines for user
// @route   GET /api/medicines
// @access  Private
exports.getAllMedicines = async (req, res) => {
  try {
    const medicines = await Medicine.find({ 
      user: req.user._id,
      isActive: true 
    }).sort({ createdAt: -1 });
    
    res.json({
      success: true,
      count: medicines.length,
      data: medicines
    });
  } catch (error) {
    console.error('Get medicines error:', error);
    res.status(500).json({
      success: false,
      error: 'Error fetching medicines'
    });
  }
};

// @desc    Create medicine
// @route   POST /api/medicines
// @access  Private
exports.createMedicine = async (req, res) => {
  try {
    const { name, dosage, frequency, times, color, icon, startDate, endDate, notes } = req.body;
    
    if (!name || !dosage || !times || times.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Please provide medicine name, dosage, and at least one time'
      });
    }
    
    const medicine = await Medicine.create({
      user: req.user._id,
      name,
      dosage,
      frequency: frequency || 'daily',
      times,
      color: color || '#4F46E5',
      icon: icon || '💊',
      startDate: startDate || new Date(),
      endDate: endDate || null,
      notes: notes || ''
    });
    
    // Generate today's tasks for this medicine
    await Task.generateDailyTasks(req.user._id, new Date());
    
    res.status(201).json({
      success: true,
      message: 'Medicine added successfully',
      data: medicine
    });
  } catch (error) {
    console.error('Create medicine error:', error);
    res.status(500).json({
      success: false,
      error: 'Error creating medicine'
    });
  }
};

// @desc    Get single medicine
// @route   GET /api/medicines/:id
// @access  Private
exports.getMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findOne({
      _id: req.params.id,
      user: req.user._id
    });
    
    if (!medicine) {
      return res.status(404).json({
        success: false,
        error: 'Medicine not found'
      });
    }
    
    res.json({
      success: true,
      data: medicine
    });
  } catch (error) {
    console.error('Get medicine error:', error);
    res.status(500).json({
      success: false,
      error: 'Error fetching medicine'
    });
  }
};

// @desc    Update medicine
// @route   PUT /api/medicines/:id
// @access  Private
exports.updateMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findOne({
      _id: req.params.id,
      user: req.user._id
    });
    
    if (!medicine) {
      return res.status(404).json({
        success: false,
        error: 'Medicine not found'
      });
    }
    
    const { name, dosage, frequency, times, color, icon, endDate, notes, isActive } = req.body;
    
    if (name) medicine.name = name;
    if (dosage) medicine.dosage = dosage;
    if (frequency) medicine.frequency = frequency;
    if (times) medicine.times = times;
    if (color) medicine.color = color;
    if (icon) medicine.icon = icon;
    if (endDate !== undefined) medicine.endDate = endDate;
    if (notes !== undefined) medicine.notes = notes;
    if (isActive !== undefined) medicine.isActive = isActive;
    
    await medicine.save();
    
    res.json({
      success: true,
      message: 'Medicine updated successfully',
      data: medicine
    });
  } catch (error) {
    console.error('Update medicine error:', error);
    res.status(500).json({
      success: false,
      error: 'Error updating medicine'
    });
  }
};

// @desc    Delete medicine
// @route   DELETE /api/medicines/:id
// @access  Private
exports.deleteMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findOne({
      _id: req.params.id,
      user: req.user._id
    });
    
    if (!medicine) {
      return res.status(404).json({
        success: false,
        error: 'Medicine not found'
      });
    }
    
    // Soft delete
    medicine.isActive = false;
    await medicine.save();
    
    res.json({
      success: true,
      message: 'Medicine deleted successfully'
    });
  } catch (error) {
    console.error('Delete medicine error:', error);
    res.status(500).json({
      success: false,
      error: 'Error deleting medicine'
    });
  }
};
