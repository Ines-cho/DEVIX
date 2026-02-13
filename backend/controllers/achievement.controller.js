const Achievement = require('../models/achievement.model');
const User = require('../models/user.model');

// @desc    Get all achievements
// @route   GET /api/achievements
// @access  Private
exports.getAllAchievements = async (req, res) => {
  try {
    const achievements = await Achievement.find().sort({ order: 1, requirement: 1 });
    
    // Get user's unlocked achievements
    const user = await User.findById(req.user._id);
    const unlockedIds = user.achievements.map(a => a.achievementId);
    
    // Add unlocked status to each achievement
    const achievementsWithStatus = achievements.map(achievement => ({
      ...achievement.toObject(),
      unlocked: unlockedIds.includes(achievement._id.toString()),
      progress: user.meetsAchievementRequirements(achievement) ? 100 : calculateProgress(user, achievement)
    }));
    
    res.json({
      success: true,
      count: achievements.length,
      data: achievementsWithStatus
    });
  } catch (error) {
    console.error('Get achievements error:', error);
    res.status(500).json({
      success: false,
      error: 'Error fetching achievements'
    });
  }
};

// @desc    Get user's achievements
// @route   GET /api/achievements/user
// @access  Private
exports.getUserAchievements = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    
    // Get achievement details
    const achievements = await Achievement.find({
      _id: { $in: user.achievements.map(a => a.achievementId) }
    });
    
    const userAchievements = user.achievements.map(ua => {
      const achievement = achievements.find(a => a._id.toString() === ua.achievementId);
      return {
        ...achievement?.toObject(),
        unlockedAt: ua.unlockedAt,
        progress: ua.progress
      };
    }).filter(a => a._id); // Remove null achievements
    
    res.json({
      success: true,
      count: userAchievements.length,
      data: userAchievements
    });
  } catch (error) {
    console.error('Get user achievements error:', error);
    res.status(500).json({
      success: false,
      error: 'Error fetching user achievements'
    });
  }
};

// @desc    Get single achievement
// @route   GET /api/achievements/:id
// @access  Private
exports.getAchievement = async (req, res) => {
  try {
    const achievement = await Achievement.findById(req.params.id);
    
    if (!achievement) {
      return res.status(404).json({
        success: false,
        error: 'Achievement not found'
      });
    }
    
    const user = await User.findById(req.user._id);
    const userAchievement = user.achievements.find(
      a => a.achievementId === achievement._id.toString()
    );
    
    res.json({
      success: true,
      data: {
        ...achievement.toObject(),
        unlocked: !!userAchievement,
        unlockedAt: userAchievement?.unlockedAt,
        progress: userAchievement?.progress || calculateProgress(user, achievement)
      }
    });
  } catch (error) {
    console.error('Get achievement error:', error);
    res.status(500).json({
      success: false,
      error: 'Error fetching achievement'
    });
  }
};

// Helper function to calculate progress
function calculateProgress(user, achievement) {
  let current = 0;
  
  switch (achievement.type) {
    case 'streak':
      current = user.currentStreak;
      break;
    case 'tasks':
      current = user.stats.totalTasksCompleted;
      break;
    case 'medicines':
      current = user.stats.totalMedicinesTaken;
      break;
    case 'puzzles':
      current = user.stats.totalPuzzlesSolved;
      break;
    case 'level':
      current = user.level;
      break;
    case 'perfect_days':
      current = user.stats.perfectDays;
      break;
  }
  
  return Math.min(100, Math.floor((current / achievement.requirement) * 100));
}
