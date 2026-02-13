const Task = require('../models/task.model');
const Medicine = require('../models/medicine.model');

// @desc    Get tasks with filters
// @route   GET /api/tasks
// @access  Private
exports.getTasks = async (req, res) => {
  try {
    const { date, status, medicineId } = req.query;
    
    const query = { user: req.user._id };
    
    if (date) {
      const targetDate = new Date(date);
      targetDate.setHours(0, 0, 0, 0);
      const nextDay = new Date(targetDate);
      nextDay.setDate(nextDay.getDate() + 1);
      
      query.scheduledDate = {
        $gte: targetDate,
        $lt: nextDay
      };
    }
    
    if (status) {
      query.status = status;
    }
    
    if (medicineId) {
      query.medicine = medicineId;
    }
    
    const tasks = await Task.find(query)
      .populate('medicine', 'name dosage icon color')
      .sort({ scheduledDate: -1, scheduledTime: 1 });
    
    res.json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({
      success: false,
      error: 'Error fetching tasks'
    });
  }
};

// @desc    Get today's tasks
// @route   GET /api/tasks/today
// @access  Private
exports.getTodayTasks = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const tasks = await Task.find({
      user: req.user._id,
      scheduledDate: {
        $gte: today,
        $lt: tomorrow
      }
    })
    .populate('medicine', 'name dosage icon color')
    .sort({ scheduledTime: 1 });
    
    const stats = {
      total: tasks.length,
      completed: tasks.filter(t => t.status === 'completed').length,
      pending: tasks.filter(t => t.status === 'pending').length,
      missed: tasks.filter(t => t.status === 'missed').length
    };
    
    res.json({
      success: true,
      data: tasks,
      stats
    });
  } catch (error) {
    console.error('Get today tasks error:', error);
    res.status(500).json({
      success: false,
      error: 'Error fetching today\'s tasks'
    });
  }
};

// @desc    Get task history
// @route   GET /api/tasks/history
// @access  Private
exports.getTaskHistory = async (req, res) => {
  try {
    const { days = 30 } = req.query;
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));
    startDate.setHours(0, 0, 0, 0);
    
    const tasks = await Task.find({
      user: req.user._id,
      scheduledDate: { $gte: startDate },
      status: { $in: ['completed', 'missed', 'skipped'] }
    })
    .populate('medicine', 'name dosage icon color')
    .sort({ scheduledDate: -1, scheduledTime: 1 });
    
    // Group by date
    const groupedTasks = {};
    tasks.forEach(task => {
      const dateKey = task.scheduledDate.toISOString().split('T')[0];
      if (!groupedTasks[dateKey]) {
        groupedTasks[dateKey] = [];
      }
      groupedTasks[dateKey].push(task);
    });
    
    res.json({
      success: true,
      data: groupedTasks
    });
  } catch (error) {
    console.error('Get task history error:', error);
    res.status(500).json({
      success: false,
      error: 'Error fetching task history'
    });
  }
};

// @desc    Complete a task (GAMIFICATION)
// @route   POST /api/tasks/complete/:id
// @access  Private
exports.completeTask = async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user._id
    }).populate('medicine', 'name icon');
    
    if (!task) {
      return res.status(404).json({
        success: false,
        error: 'Task not found'
      });
    }
    
    if (task.status === 'completed') {
      return res.status(400).json({
        success: false,
        error: 'Task already completed'
      });
    }
    
    // Complete task and award XP
    const result = await task.complete();
    
    // Generate encouragement message
    const encouragements = [
      "Great job! Keep up the excellent work! 🎉",
      "You're doing amazing! Your health is your wealth! 💪",
      "Fantastic! Another step towards your goal! 🌟",
      "Well done! Your consistency is impressive! 🏆",
      "Awesome! You're building a great habit! 🚀",
      "Perfect! Your dedication is inspiring! ⭐",
      "Excellent work! Stay on track! 🎯",
      "Wonderful! You're taking great care of yourself! 💙"
    ];
    
    const encouragement = encouragements[Math.floor(Math.random() * encouragements.length)];
    
    res.json({
      success: true,
      message: 'Task completed successfully!',
      data: {
        task,
        xpEarned: result.xpEarned,
        leveledUp: result.leveledUp,
        newLevel: result.newLevel,
        currentXP: result.currentXP,
        nextLevelXP: result.nextLevelXP,
        currentStreak: result.currentStreak,
        newAchievements: result.newAchievements,
        encouragement
      }
    });
  } catch (error) {
    console.error('Complete task error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Error completing task'
    });
  }
};

// @desc    Skip a task
// @route   POST /api/tasks/skip/:id
// @access  Private
exports.skipTask = async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user._id
    });
    
    if (!task) {
      return res.status(404).json({
        success: false,
        error: 'Task not found'
      });
    }
    
    task.status = 'skipped';
    await task.save();
    
    res.json({
      success: true,
      message: 'Task skipped',
      data: task
    });
  } catch (error) {
    console.error('Skip task error:', error);
    res.status(500).json({
      success: false,
      error: 'Error skipping task'
    });
  }
};

// @desc    Generate tasks for a date
// @route   POST /api/tasks/generate
// @access  Private
exports.generateTasks = async (req, res) => {
  try {
    const { date } = req.body;
    const targetDate = date ? new Date(date) : new Date();
    
    const tasks = await Task.generateDailyTasks(req.user._id, targetDate);
    
    res.json({
      success: true,
      message: `Generated ${tasks.length} tasks`,
      data: tasks
    });
  } catch (error) {
    console.error('Generate tasks error:', error);
    res.status(500).json({
      success: false,
      error: 'Error generating tasks'
    });
  }
};
