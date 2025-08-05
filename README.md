# Interactive Tic Tac Toe Game

A fully functional, modern Tic Tac Toe web application with both Player vs Player and Player vs Computer modes. Features intelligent AI with multiple difficulty levels, comprehensive statistics tracking, and an engaging user interface.

## ✨ Features

### Game Modes
- **Player vs Player (PvP)**: Classic two-player gameplay
- **Player vs Computer (PvC)**: Challenge the AI with three difficulty levels

### AI Difficulty Levels
- **Easy**: Random moves for beginners
- **Medium**: 70% optimal moves, 30% random moves
- **Hard**: Unbeatable AI using minimax algorithm

### Core Gameplay
- **Interactive Board**: Click any cell to make your move
- **Visual Feedback**: Smooth animations and hover effects
- **Win Detection**: Automatic detection of winning combinations
- **Draw Detection**: Recognizes when the game is a draw
- **Winning Animations**: Highlighted winning cells with pulse animation

### Advanced Features
- **Statistics Tracking**: Track wins, losses, and draws
- **Game History**: View recent game results with timestamps
- **Theme Toggle**: Switch between light and dark themes
- **Responsive Design**: Works perfectly on all devices
- **Local Storage**: Persists game data between sessions

### User Experience
- **Modern UI**: Clean, professional design with smooth animations
- **Real-time Updates**: Live game status and player turn indicators
- **Win Modal**: Beautiful victory screen with play again option
- **Keyboard Shortcuts**: Quick game controls (N for new game, Escape to close modals)
- **Accessibility**: Proper focus management and keyboard navigation

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No additional software required

### Installation
1. Download or clone the project files
2. Open `index.html` in your web browser
3. Start playing!

### File Structure
```
tic-tac-toe-app/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and themes
├── script.js           # JavaScript game logic
└── README.md           # Project documentation
```

## 🎮 How to Play

### Basic Rules
1. Players take turns placing their mark (X or O) on the 3x3 grid
2. First player to get 3 marks in a row (horizontally, vertically, or diagonally) wins
3. If all cells are filled without a winner, the game is a draw

### Game Modes

#### Player vs Player
- Two human players take turns
- Perfect for local multiplayer
- No AI involvement

#### Player vs Computer
- Play against an intelligent AI
- Choose from three difficulty levels:
  - **Easy**: AI makes random moves
  - **Medium**: AI plays optimally 70% of the time
  - **Hard**: AI is unbeatable using minimax algorithm

### Controls
- **Mouse/Touch**: Click any empty cell to make a move
- **Keyboard**: 
  - `N` - Start new game
  - `Escape` - Close modal windows

## 🔧 Technical Implementation

### Game Logic
- **Board State Management**: 3x3 array representation
- **Win Detection**: Checks all 8 possible winning combinations
- **Turn Management**: Alternates between players
- **Game State**: Tracks active/inactive game status

### AI Implementation

#### Easy Difficulty
```javascript
getRandomMove() {
    const availableMoves = this.board
        .map((cell, index) => cell === '' ? index : -1)
        .filter(index => index !== -1);
    
    return availableMoves[Math.floor(Math.random() * availableMoves.length)];
}
```

#### Medium Difficulty
- 70% chance of making optimal move
- 30% chance of making random move
- Provides challenge while remaining beatable

#### Hard Difficulty (Minimax Algorithm)
```javascript
minimax(board, depth, isMaximizing) {
    // Check terminal states
    if (this.checkWinner(board, 'O')) return 1;
    if (this.checkWinner(board, 'X')) return -1;
    if (this.isBoardFull(board)) return 0;

    if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < 9; i++) {
            if (board[i] === '') {
                board[i] = 'O';
                let score = this.minimax(board, depth + 1, false);
                board[i] = '';
                bestScore = Math.max(score, bestScore);
            }
        }
        return bestScore;
    } else {
        // Minimizing player logic
    }
}
```

### DOM Manipulation
- **Event Handling**: Click events for all game cells
- **Dynamic Updates**: Real-time board and status updates
- **Visual Feedback**: CSS animations and transitions
- **Modal Management**: Win screen and game controls

### Data Persistence
- **Local Storage**: Saves game statistics and history
- **Theme Preference**: Remembers user's theme choice
- **Game State**: Maintains data between browser sessions

## 🎨 Design Features

### Visual Design
- **Modern Interface**: Clean, card-based layout
- **Color-coded Players**: X (red) and O (green) with distinct colors
- **Smooth Animations**: Pop-in effects for moves, pulse for winners
- **Responsive Grid**: Adapts to different screen sizes
- **Icons**: Font Awesome icons for better visual communication

### Theme System
- **Light Theme**: Clean, bright interface for daytime use
- **Dark Theme**: Easy on the eyes for low-light environments
- **CSS Variables**: Dynamic theme switching
- **Persistent Settings**: Theme preference saved automatically

### Animations
- **Cell Pop-in**: New moves appear with scale animation
- **Winner Pulse**: Winning cells pulse continuously
- **Hover Effects**: Cells scale up on hover
- **Modal Transitions**: Smooth fade and slide animations

## 📊 Statistics & Analytics

### Game Statistics
- **Player X Wins**: Track wins for first player
- **Player O Wins**: Track wins for second player
- **Draws**: Count of tied games
- **Persistent Data**: Statistics saved between sessions

### Game History
- **Recent Games**: Last 10 game results
- **Timestamps**: When each game was played
- **Result Tracking**: Win, loss, or draw for each game

## 🔍 Code Structure

### JavaScript Architecture
```javascript
class TicTacToe {
    constructor() {
        // Initialize game state
    }
    
    // Game logic methods
    handleCellClick()
    makeMove()
    checkGameEnd()
    endGame()
    
    // AI methods
    makeComputerMove()
    getBestMove()
    minimax()
    
    // UI methods
    updateDisplay()
    showWinModal()
    updateStats()
    
    // Utility methods
    loadGameData()
    saveGameData()
    toggleTheme()
}
```

### Key Methods Explained

#### `handleCellClick(cell)`
- Processes player moves
- Validates move legality
- Triggers computer moves in PvC mode
- Updates game state

#### `makeComputerMove()`
- Determines AI difficulty level
- Calls appropriate AI algorithm
- Adds delay for realistic gameplay
- Updates board state

#### `minimax(board, depth, isMaximizing)`
- Implements minimax algorithm for hard AI
- Evaluates all possible game states
- Returns optimal move scores
- Enables unbeatable AI gameplay

#### `checkGameEnd()`
- Checks for winning conditions
- Detects draw scenarios
- Switches player turns
- Triggers game end sequence

## 🛠️ Customization

### Styling
The game uses CSS custom properties for easy customization:
- Change colors in the `:root` variables
- Modify animations and transitions
- Adjust board size and spacing
- Customize theme colors

### Functionality
The JavaScript is modular and extensible:
- Add new AI algorithms
- Implement different board sizes
- Add sound effects
- Integrate with external APIs

## 📋 Future Enhancements

Potential features for future versions:
- **Sound Effects**: Audio feedback for moves and wins
- **Online Multiplayer**: Real-time multiplayer over the internet
- **Tournament Mode**: Bracket-style competitions
- **Custom Themes**: User-defined color schemes
- **Game Replay**: Watch previous games
- **Achievement System**: Unlockable achievements
- **Leaderboards**: Global and local rankings
- **Mobile App**: Native mobile application

## 🧪 Testing

### Manual Testing Checklist
- [ ] All game modes work correctly
- [ ] AI difficulty levels function properly
- [ ] Win detection works for all combinations
- [ ] Draw detection functions correctly
- [ ] Statistics tracking is accurate
- [ ] Theme switching works
- [ ] Responsive design on different screen sizes
- [ ] Local storage persistence
- [ ] Keyboard shortcuts function
- [ ] Modal windows work properly

### AI Testing
- [ ] Easy AI makes random moves
- [ ] Medium AI provides appropriate challenge
- [ ] Hard AI is unbeatable
- [ ] AI responds within reasonable time

### Browser Compatibility
- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

## 🤝 Contributing

Feel free to contribute to this project:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Font Awesome for the beautiful icons
- Minimax algorithm for unbeatable AI
- Local Storage API for data persistence
- Modern CSS techniques for responsive design

---

**Happy Gaming! 🎮** 