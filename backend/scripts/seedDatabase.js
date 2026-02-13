const { sequelize } = require('../config/database');
const { Achievement } = require('../models/index');
require('dotenv').config();

const achievements = [
  // Streak Achievements
  {
    name: 'Week Warrior',
    description: 'Complete tasks for 7 days in a row',
    type: 'streak',
    requirement: 7,
    icon: '🔥',
    badgeId: 'streak_7',
    color: '#FF6B6B',
    xpReward: 100,
    rarity: 'common',
    order: 1
  },
  {
    name: 'Month Master',
    description: 'Maintain a 30-day streak',
    type: 'streak',
    requirement: 30,
    icon: '⭐',
    badgeId: 'streak_30',
    color: '#FFD93D',
    xpReward: 300,
    rarity: 'rare',
    order: 2
  },
  {
    name: 'Two Month Champion',
    description: 'Keep up your streak for 60 days',
    type: 'streak',
    requirement: 60,
    icon: '💎',
    badgeId: 'streak_60',
    color: '#6BCB77',
    xpReward: 600,
    rarity: 'epic',
    order: 3
  },
  {
    name: 'Quarter Year Legend',
    description: 'Achieve an incredible 90-day streak',
    type: 'streak',
    requirement: 90,
    icon: '👑',
    badgeId: 'streak_90',
    color: '#4D96FF',
    xpReward: 1000,
    rarity: 'legendary',
    order: 4
  },
  
  // Task Achievements
  {
    name: 'First Step',
    description: 'Complete your first task',
    type: 'tasks',
    requirement: 1,
    icon: '🎯',
    badgeId: 'tasks_1',
    color: '#95E1D3',
    xpReward: 25,
    rarity: 'common',
    order: 5
  },
  {
    name: 'Consistent Performer',
    description: 'Complete 50 tasks',
    type: 'tasks',
    requirement: 50,
    icon: '🎖️',
    badgeId: 'tasks_50',
    color: '#F38181',
    xpReward: 150,
    rarity: 'common',
    order: 6
  },
  {
    name: 'Task Master',
    description: 'Complete 100 tasks',
    type: 'tasks',
    requirement: 100,
    icon: '🏆',
    badgeId: 'tasks_100',
    color: '#AA96DA',
    xpReward: 300,
    rarity: 'rare',
    order: 7
  },
  {
    name: 'Dedication Champion',
    description: 'Complete 500 tasks',
    type: 'tasks',
    requirement: 500,
    icon: '🌟',
    badgeId: 'tasks_500',
    color: '#FCBAD3',
    xpReward: 750,
    rarity: 'epic',
    order: 8
  },
  
  // Medicine Achievements
  {
    name: 'Pill Reminder',
    description: 'Take your medicine 10 times',
    type: 'medicines',
    requirement: 10,
    icon: '💊',
    badgeId: 'medicine_10',
    color: '#A8E6CF',
    xpReward: 50,
    rarity: 'common',
    order: 9
  },
  {
    name: 'Health Conscious',
    description: 'Take your medicine 100 times',
    type: 'medicines',
    requirement: 100,
    icon: '💉',
    badgeId: 'medicine_100',
    color: '#FFD3B6',
    xpReward: 200,
    rarity: 'rare',
    order: 10
  },
  {
    name: 'Wellness Expert',
    description: 'Take your medicine 500 times',
    type: 'medicines',
    requirement: 500,
    icon: '🏥',
    badgeId: 'medicine_500',
    color: '#FFAAA5',
    xpReward: 500,
    rarity: 'epic',
    order: 11
  },
  
  // Puzzle Achievements
  {
    name: 'Brain Teaser',
    description: 'Solve 5 puzzles',
    type: 'puzzles',
    requirement: 5,
    icon: '🧩',
    badgeId: 'puzzle_5',
    color: '#B4E7CE',
    xpReward: 75,
    rarity: 'common',
    order: 12
  },
  {
    name: 'Logic Master',
    description: 'Solve 25 puzzles',
    type: 'puzzles',
    requirement: 25,
    icon: '🎲',
    badgeId: 'puzzle_25',
    color: '#C5A3FF',
    xpReward: 200,
    rarity: 'rare',
    order: 13
  },
  {
    name: 'Genius Mind',
    description: 'Solve 100 puzzles',
    type: 'puzzles',
    requirement: 100,
    icon: '🧠',
    badgeId: 'puzzle_100',
    color: '#A8D8EA',
    xpReward: 500,
    rarity: 'epic',
    order: 14
  },
  
  // Level Achievements
  {
    name: 'Beginner',
    description: 'Reach Level 5',
    type: 'level',
    requirement: 5,
    icon: '📈',
    badgeId: 'level_5',
    color: '#FEB2B2',
    xpReward: 100,
    rarity: 'common',
    order: 15
  },
  {
    name: 'Advanced',
    description: 'Reach Level 10',
    type: 'level',
    requirement: 10,
    icon: '📊',
    badgeId: 'level_10',
    color: '#FED7AA',
    xpReward: 250,
    rarity: 'rare',
    order: 16
  },
  {
    name: 'Expert',
    description: 'Reach Level 20',
    type: 'level',
    requirement: 20,
    icon: '🚀',
    badgeId: 'level_20',
    color: '#BEE3F8',
    xpReward: 500,
    rarity: 'epic',
    order: 17
  },
  {
    name: 'Legendary',
    description: 'Reach Level 50',
    type: 'level',
    requirement: 50,
    icon: '⚡',
    badgeId: 'level_50',
    color: '#D6BCFA',
    xpReward: 1500,
    rarity: 'legendary',
    order: 18
  },
  
  // Perfect Days
  {
    name: 'Perfect Day',
    description: 'Complete all tasks in a single day',
    type: 'perfect_days',
    requirement: 1,
    icon: '✨',
    badgeId: 'perfect_1',
    color: '#FEFCBF',
    xpReward: 50,
    rarity: 'common',
    order: 19
  },
  {
    name: 'Consistency King',
    description: 'Have 10 perfect days',
    type: 'perfect_days',
    requirement: 10,
    icon: '💫',
    badgeId: 'perfect_10',
    color: '#C6F6D5',
    xpReward: 200,
    rarity: 'rare',
    order: 20
  }
];

async function seedAchievements() {
  try {
    // Connect to database
    await sequelize.authenticate();
    console.log('📊 Connected to SQLite database');
    
    // Sync database (create tables)
    await sequelize.sync({ force: true }); // force: true will drop and recreate tables
    console.log('🗄️  Database synchronized');
    
    // Insert achievements
    await Achievement.bulkCreate(achievements);
    console.log(`✅ Successfully seeded ${achievements.length} achievements`);
    
    // Display achievements
    const allAchievements = await Achievement.findAll({ order: [['order', 'ASC']] });
    console.log('\n🏆 Achievements created:');
    allAchievements.forEach(achievement => {
      console.log(`   ${achievement.icon} ${achievement.name} - ${achievement.description}`);
    });
    
    console.log('\n✨ Database seeding completed!');
    console.log('📁 Database file: backend/database/neural.db\n');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

// Run the seed function
seedAchievements();
