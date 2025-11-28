# Tetris Game

A fully playable Tetris game built with HTML5, CSS, and vanilla JavaScript. No dependencies required!

## 🎮 Features

- **Full Tetris Gameplay** - All 7 classic tetrominoes (I, O, T, S, Z, J, L)
- **Score Tracking** - Points increase with difficulty level
- **Progressive Difficulty** - Game speeds up as you advance levels
- **Next Piece Preview** - See your upcoming tetromino
- **Line Clearing** - Complete rows to earn points
- **Responsive Design** - Works on desktop and mobile devices
- **Modern UI** - Beautiful gradient design with dark theme
- **Keyboard Controls** - Intuitive controls for smooth gameplay

## 📁 Project Structure

```
tetris-game/
├── index.html       # Main game interface
├── style.css        # Game styling and layout
├── script.js        # Game logic and mechanics
├── tests.html       # Test suite
└── README.md        # This file
```

## 🚀 Getting Started

### Quick Start

1. Clone or download the repository
2. Open `index.html` in your web browser
3. Click "START" to begin playing

No installation or build process required!

### Running Tests

Open `tests.html` in your web browser to run the complete test suite with 30+ tests.

## ⌨️ Controls

| Key | Action |
|-----|--------|
| `←` `→` | Move piece left/right |
| `↑` | Rotate piece |
| `↓` | Soft drop (faster fall) |
| `Space` | Hard drop (instant placement) |
| `START` button | Begin new game |
| `PAUSE` button | Pause/resume game |

## 🎯 Game Rules

1. **Block Falling** - Pieces fall from the top automatically
2. **Row Completion** - Complete a horizontal row to clear it
3. **Scoring**:
   - 1 line: 40 points × level
   - 2 lines: 100 points × level
   - 3 lines: 300 points × level
   - 4 lines (Tetris): 1200 points × level
4. **Level Up** - Advance 1 level for every 10 lines cleared
5. **Difficulty** - Game speeds up 50ms per level
6. **Game Over** - Game ends when a piece cannot spawn at the top

## 🧩 Tetrominoes

The 7 classic Tetris pieces:

- **I (Cyan)** - Four blocks in a line
- **O (Yellow)** - 2×2 square
- **T (Purple)** - T-shaped piece
- **S (Mint)** - S-shaped piece
- **Z (Red)** - Z-shaped piece
- **J (Teal)** - J-shaped piece
- **L (Orange)** - L-shaped piece

## 📊 Scoring System

Points are calculated based on the number of lines cleared and your current level:

```
Lines Cleared × Multiplier × Level = Points
```

**Multipliers:**
- Single line: 40
- Double line: 100
- Triple line: 300
- Tetris (4 lines): 1200

Example: Clearing 4 lines at level 2 = 1200 × 2 = 2400 points

## 🔧 Level Progression

- **Level 1**: 1000ms drop speed
- **Level 2**: 950ms drop speed
- **Level 3**: 900ms drop speed
- ... and so on, decreasing by 50ms per level
- **Minimum drop speed**: 100ms (at level 19+)

## 🧪 Testing

The test suite includes 30+ tests across 6 categories:

1. **Grid and Board Tests** - Board initialization and manipulation
2. **Rotation Tests** - Tetromino rotation mechanics
3. **Piece Tests** - Piece properties validation
4. **Collision Detection Tests** - Wall and piece collision
5. **Scoring Tests** - Point calculation validation
6. **Level Progression Tests** - Level and difficulty scaling

### Running Tests

```
1. Open tests.html in your browser
2. Tests run automatically on page load
3. View results with pass/fail status
4. Check summary statistics
```

## 🎨 Customization

### Change Colors

Edit `COLORS` array in `script.js`:

```javascript
const COLORS = [
    '#FF6B6B', // Red
    '#4ECDC4', // Teal
    '#45B7D1', // Blue
    // ... customize here
];
```

### Adjust Game Speed

Modify `dropSpeed` calculation in `script.js`:

```javascript
// Default: 1000ms initial speed, -50ms per level
dropSpeed = Math.max(100, 1000 - (level - 1) * 50);
```

### Change Grid Size

Update constants in `script.js`:

```javascript
const GRID_WIDTH = 10;   // Horizontal blocks
const GRID_HEIGHT = 20;  // Vertical blocks
const BLOCK_SIZE = 30;   // Pixel size of each block
```

## 🌐 Browser Support

- Chrome/Chromium (recommended)
- Firefox
- Safari
- Edge
- Any modern browser with HTML5 Canvas support

## 📱 Responsive Features

- Works on desktop, tablet, and mobile
- Touch-friendly button sizes
- Responsive grid layout
- Auto-scaling canvas

## 🛠️ Technical Details

### Game Loop

The game uses `requestAnimationFrame` for smooth 60fps rendering with configurable drop speed.

### Collision Detection

Uses 2D array-based collision detection checking:
- Wall boundaries (left, right, bottom)
- Existing blocks on the board
- Other falling pieces

### Rotation System

Implements 90-degree clockwise rotation with wall kick detection to prevent invalid placements.

### Line Clearing

Scans board rows from bottom to top, removes complete lines, and shifts remaining rows down.

## 📝 Code Structure

### Global Variables
- `board` - 2D array representing game grid
- `currentPiece` - Active falling tetromino
- `nextPiece` - Preview of next piece
- `score`, `lines`, `level` - Game statistics
- `gameRunning`, `gamePaused` - Game state

### Key Functions
- `startGame()` - Initialize new game
- `gameLoop()` - Main game update loop
- `collision()` - Check piece collisions
- `lockPiece()` - Add piece to board
- `clearLines()` - Remove complete rows
- `rotate()` - Rotate piece 90 degrees
- `dropPiece()` - Move piece down
- `draw()` - Render game state

## 🐛 Known Limitations

- No sound effects
- No animations for line clears
- No high score persistence (resets on page reload)
- No multiplayer support
- No piece hold feature

## 🚀 Future Enhancements

- [ ] Sound effects and background music
- [ ] High score saving (localStorage)
- [ ] Difficulty settings
- [ ] Piece hold/swap feature
- [ ] Ghost piece preview
- [ ] Multiplayer online support
- [ ] Dark/Light theme toggle
- [ ] Custom game speed settings

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Author

Created as a vanilla JavaScript Tetris implementation with no external dependencies.

## 🤝 Contributing

Contributions are welcome! Feel free to fork, modify, and improve.

---

**Enjoy the game! 🎮**
