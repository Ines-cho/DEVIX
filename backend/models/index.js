const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

// Medicine Model
const Medicine = sequelize.define('Medicine', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'id'
    }
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  dosage: {
    type: DataTypes.STRING,
    allowNull: false
  },
  frequency: {
    type: DataTypes.STRING,
    defaultValue: 'daily'
  },
  times: {
    type: DataTypes.JSON,
    defaultValue: []
  },
  color: {
    type: DataTypes.STRING,
    defaultValue: '#4F46E5'
  },
  icon: {
    type: DataTypes.STRING,
    defaultValue: '💊'
  },
  startDate: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  endDate: {
    type: DataTypes.DATE,
    allowNull: true
  },
  notes: {
    type: DataTypes.TEXT,
    defaultValue: ''
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  reminders: {
    type: DataTypes.JSON,
    defaultValue: {
      enabled: true,
      minutesBefore: 15
    }
  }
});

// Task Model
const Task = sequelize.define('Task', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'id'
    }
  },
  medicineId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Medicines',
      key: 'id'
    }
  },
  scheduledTime: {
    type: DataTypes.STRING,
    allowNull: false
  },
  scheduledDate: {
    type: DataTypes.DATE,
    allowNull: false
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: 'pending'
  },
  completedAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  notes: {
    type: DataTypes.TEXT,
    defaultValue: ''
  },
  xpEarned: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }
});

// Achievement Model
const Achievement = sequelize.define('Achievement', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  type: {
    type: DataTypes.STRING,
    allowNull: false
  },
  requirement: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  icon: {
    type: DataTypes.STRING,
    defaultValue: '🏆'
  },
  badgeId: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  color: {
    type: DataTypes.STRING,
    defaultValue: '#FFD700'
  },
  xpReward: {
    type: DataTypes.INTEGER,
    defaultValue: 50
  },
  rarity: {
    type: DataTypes.STRING,
    defaultValue: 'common'
  },
  isSecret: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  order: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }
});

// Puzzle Model
const Puzzle = sequelize.define('Puzzle', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'id'
    }
  },
  type: {
    type: DataTypes.STRING,
    allowNull: false
  },
  level: {
    type: DataTypes.INTEGER,
    defaultValue: 1
  },
  difficulty: {
    type: DataTypes.STRING,
    defaultValue: 'beginner'
  },
  puzzleData: {
    type: DataTypes.JSON,
    allowNull: false
  },
  solution: {
    type: DataTypes.JSON,
    allowNull: false
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: 'in-progress'
  },
  startedAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  completedAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  attempts: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  hintsUsed: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  timeSpent: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  score: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  xpEarned: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }
});

// Define associations
const User = require('./user.model');

User.hasMany(Medicine, { foreignKey: 'userId', onDelete: 'CASCADE' });
Medicine.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(Task, { foreignKey: 'userId', onDelete: 'CASCADE' });
Task.belongsTo(User, { foreignKey: 'userId' });
Medicine.hasMany(Task, { foreignKey: 'medicineId', onDelete: 'CASCADE' });
Task.belongsTo(Medicine, { foreignKey: 'medicineId' });

User.hasMany(Puzzle, { foreignKey: 'userId', onDelete: 'CASCADE' });
Puzzle.belongsTo(User, { foreignKey: 'userId' });

// Task methods
Task.prototype.complete = async function() {
  if (this.status === 'completed') {
    throw new Error('Task already completed');
  }
  
  this.status = 'completed';
  this.completedAt = new Date();
  
  const scheduledDateTime = new Date(this.scheduledDate);
  const [hours, minutes] = this.scheduledTime.split(':');
  scheduledDateTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
  
  const now = new Date();
  const diffMinutes = Math.abs((now - scheduledDateTime) / (1000 * 60));
  
  let xp = 10;
  if (diffMinutes <= 15) {
    xp = 20;
  } else if (diffMinutes <= 60) {
    xp = 15;
  }
  
  this.xpEarned = xp;
  await this.save();
  
  const user = await User.findByPk(this.userId);
  if (user) {
    const stats = user.stats || {};
    stats.totalTasksCompleted = (stats.totalTasksCompleted || 0) + 1;
    stats.totalMedicinesTaken = (stats.totalMedicinesTaken || 0) + 1;
    user.stats = stats;
    await user.save();
    
    await user.updateStreak();
    const xpResult = await user.addXP(xp);
    const newAchievements = await user.checkAchievements();
    
    return {
      xpEarned: xp,
      ...xpResult,
      newAchievements,
      currentStreak: user.currentStreak
    };
  }
  
  return { xpEarned: xp };
};

// Puzzle methods
Puzzle.prototype.complete = async function(timeSpent) {
  this.status = 'completed';
  this.completedAt = new Date();
  this.timeSpent = timeSpent;
  
  let baseScore = 100;
  baseScore -= this.hintsUsed * 10;
  if (this.attempts > 1) {
    baseScore -= (this.attempts - 1) * 5;
  }
  if (timeSpent < 60) {
    baseScore += 20;
  } else if (timeSpent < 120) {
    baseScore += 10;
  }
  
  this.score = Math.max(0, baseScore);
  
  const difficultyMultiplier = {
    'beginner': 1,
    'intermediate': 1.5,
    'advanced': 2
  };
  
  this.xpEarned = Math.floor(this.score * difficultyMultiplier[this.difficulty]);
  await this.save();
  
  const user = await User.findByPk(this.userId);
  if (user) {
    const stats = user.stats || {};
    stats.totalPuzzlesSolved = (stats.totalPuzzlesSolved || 0) + 1;
    user.stats = stats;
    await user.save();
    
    const xpResult = await user.addXP(this.xpEarned);
    const newAchievements = await user.checkAchievements();
    
    return {
      score: this.score,
      xpEarned: this.xpEarned,
      ...xpResult,
      newAchievements
    };
  }
  
  return { score: this.score, xpEarned: this.xpEarned };
};

module.exports = {
  Medicine,
  Task,
  Achievement,
  Puzzle
};
