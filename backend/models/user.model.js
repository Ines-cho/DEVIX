const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const bcrypt = require('bcryptjs');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  // Authentication
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true
    }
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  
  // Profile
  avatar: {
    type: DataTypes.STRING,
    allowNull: true
  },
  healthGoal: {
    type: DataTypes.TEXT,
    defaultValue: ''
  },
  
  // Gamification
  level: {
    type: DataTypes.INTEGER,
    defaultValue: 1
  },
  xp: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  totalXP: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  
  // Streaks
  currentStreak: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  longestStreak: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  lastTaskCompletionDate: {
    type: DataTypes.DATE,
    allowNull: true
  },
  
  // Statistics (stored as JSON)
  stats: {
    type: DataTypes.JSON,
    defaultValue: {
      totalTasksCompleted: 0,
      totalMedicinesTaken: 0,
      totalPuzzlesSolved: 0,
      perfectDays: 0,
      weeklyCompletionRate: 0
    }
  },
  
  // Achievements (stored as JSON array)
  achievements: {
    type: DataTypes.JSON,
    defaultValue: []
  },
  
  // Badges (stored as JSON array)
  badges: {
    type: DataTypes.JSON,
    defaultValue: []
  },
  
  // Account Status
  isEmailVerified: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  lastLogin: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  hooks: {
    beforeCreate: async (user) => {
      if (user.password) {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(user.password, salt);
      }
    },
    beforeUpdate: async (user) => {
      if (user.changed('password')) {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(user.password, salt);
      }
    }
  }
});

// Instance methods
User.prototype.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

User.prototype.getXPForNextLevel = function() {
  return Math.floor(100 * Math.pow(1.5, this.level - 1));
};

User.prototype.addXP = async function(amount) {
  this.xp += amount;
  this.totalXP += amount;
  
  let leveledUp = false;
  let newLevel = this.level;
  
  while (this.xp >= this.getXPForNextLevel()) {
    this.xp -= this.getXPForNextLevel();
    this.level += 1;
    newLevel = this.level;
    leveledUp = true;
  }
  
  await this.save();
  
  return { 
    leveledUp, 
    newLevel, 
    currentXP: this.xp, 
    nextLevelXP: this.getXPForNextLevel() 
  };
};

User.prototype.updateStreak = async function() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  if (!this.lastTaskCompletionDate) {
    this.currentStreak = 1;
    this.lastTaskCompletionDate = today;
  } else {
    const lastDate = new Date(this.lastTaskCompletionDate);
    lastDate.setHours(0, 0, 0, 0);
    
    const diffTime = today - lastDate;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
      // Same day
    } else if (diffDays === 1) {
      this.currentStreak += 1;
      this.lastTaskCompletionDate = today;
    } else {
      this.currentStreak = 1;
      this.lastTaskCompletionDate = today;
    }
  }
  
  if (this.currentStreak > this.longestStreak) {
    this.longestStreak = this.currentStreak;
  }
  
  await this.save();
  return this.currentStreak;
};

User.prototype.checkAchievements = async function() {
  const Achievement = require('./achievement.model');
  const achievements = await Achievement.findAll();
  const unlockedAchievements = [];
  
  const currentAchievements = this.achievements || [];
  
  for (const achievement of achievements) {
    const hasAchievement = currentAchievements.some(
      a => a.achievementId === achievement.id
    );
    
    if (!hasAchievement && this.meetsAchievementRequirements(achievement)) {
      currentAchievements.push({
        achievementId: achievement.id,
        unlockedAt: new Date(),
        progress: 100
      });
      unlockedAchievements.push(achievement);
      
      await this.addXP(achievement.xpReward);
      
      if (achievement.badgeId && !this.badges.includes(achievement.badgeId)) {
        this.badges = [...this.badges, achievement.badgeId];
      }
    }
  }
  
  if (unlockedAchievements.length > 0) {
    this.achievements = currentAchievements;
    await this.save();
  }
  
  return unlockedAchievements;
};

User.prototype.meetsAchievementRequirements = function(achievement) {
  const stats = this.stats || {};
  
  switch (achievement.type) {
    case 'streak':
      return this.currentStreak >= achievement.requirement;
    case 'tasks':
      return stats.totalTasksCompleted >= achievement.requirement;
    case 'medicines':
      return stats.totalMedicinesTaken >= achievement.requirement;
    case 'puzzles':
      return stats.totalPuzzlesSolved >= achievement.requirement;
    case 'level':
      return this.level >= achievement.requirement;
    case 'perfect_days':
      return stats.perfectDays >= achievement.requirement;
    default:
      return false;
  }
};

module.exports = User;
