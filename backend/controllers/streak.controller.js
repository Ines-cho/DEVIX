const User = require('../models/user.model');
const Task = require('../models/task.model');

// @desc    Get streak information
// @route   GET /api/streaks
// @access  Private
exports.getStreakInfo = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    
    // Check if streak should be broken (no tasks completed yesterday)
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    yesterday.setHours(0, 0, 0, 0);
    
    const lastCompletionDate = user.lastTaskCompletionDate 
      ? new Date(user.lastTaskCompletionDate)
      : null;
    
    let streakStatus = 'active';
    
    if (lastCompletionDate) {
      lastCompletionDate.setHours(0, 0, 0, 0);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      const diffDays = Math.floor((today - lastCompletionDate) / (1000 * 60 * 60 * 24));
      
      if (diffDays > 1) {
        streakStatus = 'broken';
      } else if (diffDays === 1) {
        streakStatus = 'at_risk';
      }
    }
    
    // Get streak milestones
    const milestones = [
      { days: 7, name: 'Week Warrior', achieved: user.currentStreak >= 7 || user.longestStreak >= 7 },
      { days: 30, name: 'Month Master', achieved: user.currentStreak >= 30 || user.longestStreak >= 30 },
      { days: 60, name: 'Two Month Champion', achieved: user.currentStreak >= 60 || user.longestStreak >= 60 },
      { days: 90, name: 'Quarter Year Legend', achieved: user.currentStreak >= 90 || user.longestStreak >= 90 }
    ];
    
    res.json({
      success: true,
      data: {
        currentStreak: user.currentStreak,
        longestStreak: user.longestStreak,
        lastTaskCompletionDate: user.lastTaskCompletionDate,
        streakStatus,
        milestones
      }
    });
  } catch (error) {
    console.error('Get streak info error:', error);
    res.status(500).json({
      success: false,
      error: 'Error fetching streak information'
    });
  }
};

// @desc    Get calendar data for streak visualization
// @route   GET /api/streaks/calendar
// @access  Private
exports.getCalendarData = async (req, res) => {
  try {
    const { month, year } = req.query;
    
    const targetDate = new Date();
    if (month && year) {
      targetDate.setFullYear(parseInt(year), parseInt(month) - 1, 1);
    } else {
      targetDate.setDate(1);
    }
    
    targetDate.setHours(0, 0, 0, 0);
    
    // Get first and last day of month
    const firstDay = new Date(targetDate);
    const lastDay = new Date(targetDate.getFullYear(), targetDate.getMonth() + 1, 0);
    lastDay.setHours(23, 59, 59, 999);
    
    // Get all tasks for the month
    const tasks = await Task.find({
      user: req.user._id,
      scheduledDate: {
        $gte: firstDay,
        $lte: lastDay
      }
    }).select('scheduledDate status');
    
    // Group tasks by date
    const calendar = {};
    
    for (let d = new Date(firstDay); d <= lastDay; d.setDate(d.getDate() + 1)) {
      const dateKey = d.toISOString().split('T')[0];
      const dayTasks = tasks.filter(t => {
        const taskDate = new Date(t.scheduledDate);
        return taskDate.toISOString().split('T')[0] === dateKey;
      });
      
      const completed = dayTasks.filter(t => t.status === 'completed').length;
      const total = dayTasks.length;
      
      calendar[dateKey] = {
        completed,
        total,
        isPerfect: total > 0 && completed === total,
        hasActivity: total > 0
      };
    }
    
    res.json({
      success: true,
      data: {
        month: targetDate.getMonth() + 1,
        year: targetDate.getFullYear(),
        calendar
      }
    });
  } catch (error) {
    console.error('Get calendar data error:', error);
    res.status(500).json({
      success: false,
      error: 'Error fetching calendar data'
    });
  }
};
