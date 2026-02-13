const Puzzle = require('../models/puzzle.model');

// @desc    Get user's puzzles
// @route   GET /api/puzzles
// @access  Private
exports.getPuzzles = async (req, res) => {
  try {
    const { status, type, limit = 20 } = req.query;
    
    const query = { user: req.user._id };
    
    if (status) query.status = status;
    if (type) query.type = type;
    
    const puzzles = await Puzzle.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));
    
    res.json({
      success: true,
      count: puzzles.length,
      data: puzzles
    });
  } catch (error) {
    console.error('Get puzzles error:', error);
    res.status(500).json({
      success: false,
      error: 'Error fetching puzzles'
    });
  }
};

// @desc    Generate new puzzle
// @route   POST /api/puzzles/generate
// @access  Private
exports.generatePuzzle = async (req, res) => {
  try {
    const { type = 'logic', difficulty = 'beginner' } = req.body;
    
    let puzzleData, solution;
    
    // Generate puzzle based on type
    switch (type) {
      case 'logic':
        ({ puzzleData, solution } = generateLogicPuzzle(difficulty));
        break;
      case 'memory':
        ({ puzzleData, solution } = generateMemoryPuzzle(difficulty));
        break;
      case 'pattern':
        ({ puzzleData, solution } = generatePatternPuzzle(difficulty));
        break;
      case 'math':
        ({ puzzleData, solution } = generateMathPuzzle(difficulty));
        break;
      default:
        ({ puzzleData, solution } = generateLogicPuzzle(difficulty));
    }
    
    const puzzle = await Puzzle.create({
      user: req.user._id,
      type,
      difficulty,
      level: calculateLevel(difficulty),
      puzzleData,
      solution
    });
    
    // Don't send solution to client
    const puzzleResponse = puzzle.toObject();
    delete puzzleResponse.solution;
    
    res.status(201).json({
      success: true,
      message: 'Puzzle generated successfully',
      data: puzzleResponse
    });
  } catch (error) {
    console.error('Generate puzzle error:', error);
    res.status(500).json({
      success: false,
      error: 'Error generating puzzle'
    });
  }
};

// @desc    Get single puzzle
// @route   GET /api/puzzles/:id
// @access  Private
exports.getPuzzle = async (req, res) => {
  try {
    const puzzle = await Puzzle.findOne({
      _id: req.params.id,
      user: req.user._id
    });
    
    if (!puzzle) {
      return res.status(404).json({
        success: false,
        error: 'Puzzle not found'
      });
    }
    
    // Don't send solution if puzzle is not completed
    const puzzleResponse = puzzle.toObject();
    if (puzzle.status !== 'completed') {
      delete puzzleResponse.solution;
    }
    
    res.json({
      success: true,
      data: puzzleResponse
    });
  } catch (error) {
    console.error('Get puzzle error:', error);
    res.status(500).json({
      success: false,
      error: 'Error fetching puzzle'
    });
  }
};

// @desc    Complete puzzle
// @route   POST /api/puzzles/:id/complete
// @access  Private
exports.completePuzzle = async (req, res) => {
  try {
    const { answer, timeSpent } = req.body;
    
    const puzzle = await Puzzle.findOne({
      _id: req.params.id,
      user: req.user._id
    });
    
    if (!puzzle) {
      return res.status(404).json({
        success: false,
        error: 'Puzzle not found'
      });
    }
    
    if (puzzle.status === 'completed') {
      return res.status(400).json({
        success: false,
        error: 'Puzzle already completed'
      });
    }
    
    puzzle.attempts += 1;
    
    // Check if answer is correct
    const isCorrect = checkAnswer(puzzle.solution, answer);
    
    if (isCorrect) {
      const result = await puzzle.complete(timeSpent || 0);
      
      res.json({
        success: true,
        message: 'Puzzle completed successfully! 🎉',
        data: {
          puzzle,
          correct: true,
          score: result.score,
          xpEarned: result.xpEarned,
          leveledUp: result.leveledUp,
          newLevel: result.newLevel,
          newAchievements: result.newAchievements
        }
      });
    } else {
      await puzzle.save();
      
      res.json({
        success: false,
        message: 'Incorrect answer. Try again!',
        data: {
          correct: false,
          attempts: puzzle.attempts,
          remainingAttempts: Math.max(0, 3 - puzzle.attempts)
        }
      });
    }
  } catch (error) {
    console.error('Complete puzzle error:', error);
    res.status(500).json({
      success: false,
      error: 'Error completing puzzle'
    });
  }
};

// @desc    Get hint for puzzle
// @route   POST /api/puzzles/:id/hint
// @access  Private
exports.getHint = async (req, res) => {
  try {
    const puzzle = await Puzzle.findOne({
      _id: req.params.id,
      user: req.user._id
    });
    
    if (!puzzle) {
      return res.status(404).json({
        success: false,
        error: 'Puzzle not found'
      });
    }
    
    puzzle.hints_used += 1;
    await puzzle.save();
    
    const hint = generateHint(puzzle);
    
    res.json({
      success: true,
      data: {
        hint,
        hintsUsed: puzzle.hints_used
      }
    });
  } catch (error) {
    console.error('Get hint error:', error);
    res.status(500).json({
      success: false,
      error: 'Error getting hint'
    });
  }
};

// Helper functions for puzzle generation
function generateLogicPuzzle(difficulty) {
  const gridSize = difficulty === 'beginner' ? 3 : difficulty === 'intermediate' ? 4 : 5;
  
  // Generate a simple pattern matching puzzle
  const symbols = ['⚡', '💧', '🔥', '🌿', '❄️', '💨'];
  const grid = [];
  const pattern = [];
  
  for (let i = 0; i < gridSize * gridSize; i++) {
    grid.push(symbols[Math.floor(Math.random() * 4)]);
  }
  
  // Create a simple pattern to find
  for (let i = 0; i < 3; i++) {
    pattern.push(symbols[Math.floor(Math.random() * 4)]);
  }
  
  return {
    puzzleData: {
      type: 'pattern_match',
      grid,
      gridSize,
      pattern,
      question: 'Match the pattern sequence'
    },
    solution: pattern.join(',')
  };
}

function generateMemoryPuzzle(difficulty) {
  const pairCount = difficulty === 'beginner' ? 4 : difficulty === 'intermediate' ? 6 : 8;
  const symbols = ['🎯', '⭐', '🎨', '🎭', '🎪', '🎬', '🎸', '🎹', '🎺', '🎻'];
  
  const cards = [];
  for (let i = 0; i < pairCount; i++) {
    cards.push({ id: i * 2, symbol: symbols[i], matched: false });
    cards.push({ id: i * 2 + 1, symbol: symbols[i], matched: false });
  }
  
  // Shuffle cards
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  
  return {
    puzzleData: {
      type: 'memory_match',
      cards: cards.map(c => ({ id: c.id, matched: false })),
      pairCount
    },
    solution: { cards }
  };
}

function generatePatternPuzzle(difficulty) {
  const sequence = [2, 4, 8, 16, 32];
  const question = 'What comes next in the sequence?';
  
  return {
    puzzleData: {
      type: 'number_sequence',
      sequence: sequence.slice(0, -1),
      question
    },
    solution: sequence[sequence.length - 1].toString()
  };
}

function generateMathPuzzle(difficulty) {
  const num1 = Math.floor(Math.random() * 10) + 1;
  const num2 = Math.floor(Math.random() * 10) + 1;
  const operations = ['+', '-', '*'];
  const operation = operations[Math.floor(Math.random() * (difficulty === 'beginner' ? 2 : 3))];
  
  let answer;
  switch (operation) {
    case '+':
      answer = num1 + num2;
      break;
    case '-':
      answer = num1 - num2;
      break;
    case '*':
      answer = num1 * num2;
      break;
  }
  
  return {
    puzzleData: {
      type: 'math',
      question: `${num1} ${operation} ${num2} = ?`
    },
    solution: answer.toString()
  };
}

function checkAnswer(solution, userAnswer) {
  if (typeof solution === 'object' && solution.cards) {
    // Memory puzzle - check if all cards matched
    return true; // Simplified for now
  }
  
  return solution.toString().toLowerCase() === userAnswer.toString().toLowerCase();
}

function generateHint(puzzle) {
  const hints = {
    logic: 'Look for repeating patterns in the grid',
    memory: 'Try to remember the positions of matching pairs',
    pattern: 'Look at how each number relates to the previous one',
    math: 'Follow the order of operations'
  };
  
  return hints[puzzle.type] || 'Think carefully about the puzzle';
}

function calculateLevel(difficulty) {
  switch (difficulty) {
    case 'beginner': return 1;
    case 'intermediate': return 2;
    case 'advanced': return 3;
    default: return 1;
  }
}
