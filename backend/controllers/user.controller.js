const User = require('../models/user.model');

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    
    res.json({
      success: true,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        healthGoal: user.healthGoal,
        avatar: user.avatar,
        level: user.level,
        xp: user.xp,
        totalXP: user.totalXP,
        nextLevelXP: user.getXPForNextLevel(),
        currentStreak: user.currentStreak,
        longestStreak: user.longestStreak,
        stats: user.stats,
        achievements: user.achievements,
        badges: user.badges,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      error: 'Error fetching profile'
    });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
exports.updateProfile = async (req, res) => {
  try {
    const { name, healthGoal, avatar } = req.body;
    
    const user = await User.findById(req.user._id);
    
    if (name) user.name = name;
    if (healthGoal !== undefined) user.healthGoal = healthGoal;
    if (avatar) user.avatar = avatar;
    
    await user.save();
    
    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: {
        name: user.name,
        healthGoal: user.healthGoal,
        avatar: user.avatar
      }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      error: 'Error updating profile'
    });
  }
};

// @desc    Get user stats
// @route   GET /api/users/stats
// @access  Private
exports.getStats = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    
    res.json({
      success: true,
      data: {
        level: user.level,
        xp: user.xp,
        totalXP: user.totalXP,
        nextLevelXP: user.getXPForNextLevel(),
        currentStreak: user.currentStreak,
        longestStreak: user.longestStreak,
        stats: user.stats,
        achievementCount: user.achievements.length,
        badgeCount: user.badges.length
      }
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({
      success: false,
      error: 'Error fetching stats'
    });
  }
};

// @desc    Get leaderboard
// @route   GET /api/users/leaderboard
// @access  Private
exports.getLeaderboard = async (req, res) => {
  try {
    const topUsers = await User.find({ isActive: true })
      .select('name level totalXP currentStreak stats.totalTasksCompleted')
      .sort({ totalXP: -1 })
      .limit(10);
    
    res.json({
      success: true,
      data: topUsers.map((user, index) => ({
        rank: index + 1,
        name: user.name,
        level: user.level,
        totalXP: user.totalXP,
        currentStreak: user.currentStreak,
        tasksCompleted: user.stats.totalTasksCompleted
      }))
    });
  } catch (error) {
    console.error('Get leaderboard error:', error);
    res.status(500).json({
      success: false,
      error: 'Error fetching leaderboard'
    });
  }
};
