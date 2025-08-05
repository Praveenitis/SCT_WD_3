class TicTacToe {
    constructor() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameMode = 'pvp'; // 'pvp' or 'pvc'
        this.difficulty = 'easy'; // 'easy', 'medium', 'hard'
        this.gameActive = true;
        this.winningCombinations = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6] // Diagonals
        ];
        
        this.stats = {
            playerXWins: 0,
            playerOWins: 0,
            draws: 0
        };
        
        this.gameHistory = [];
        
        this.initializeElements();
        this.bindEvents();
        this.loadGameData();
        this.updateDisplay();
    }

    initializeElements() {
        // Game board cells
        this.cells = document.querySelectorAll('.cell');
        
        // Game status elements
        this.currentPlayerElement = document.getElementById('currentPlayer');
        this.gameMessageElement = document.getElementById('gameMessage');
        
        // Control elements
        this.modeButtons = document.querySelectorAll('.mode-btn');
        this.difficultyButtons = document.querySelectorAll('.difficulty-btn');
        this.difficultySelection = document.getElementById('difficultySelection');
        this.newGameBtn = document.getElementById('newGameBtn');
        this.resetStatsBtn = document.getElementById('resetStatsBtn');
        this.themeToggle = document.getElementById('themeToggle');
        
        // Stats elements
        this.playerXWinsElement = document.getElementById('playerXWins');
        this.playerOWinsElement = document.getElementById('playerOWins');
        this.drawsElement = document.getElementById('draws');
        this.historyList = document.getElementById('historyList');
        
        // Modal elements
        this.winModal = document.getElementById('winModal');
        this.winTitle = document.getElementById('winTitle');
        this.winnerDisplay = document.getElementById('winnerDisplay');
        this.winnerText = document.getElementById('winnerText');
        this.winningLine = document.getElementById('winningLine');
        this.playAgainBtn = document.getElementById('playAgainBtn');
        this.closeModalBtn = document.getElementById('closeModalBtn');
    }

    bindEvents() {
        // Cell click events
        this.cells.forEach(cell => {
            cell.addEventListener('click', (e) => {
                this.handleCellClick(e.target);
            });
        });

        // Mode selection
        this.modeButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setGameMode(e.target.dataset.mode);
            });
        });

        // Difficulty selection
        this.difficultyButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setDifficulty(e.target.dataset.difficulty);
            });
        });

        // Game actions
        this.newGameBtn.addEventListener('click', () => this.newGame());
        this.resetStatsBtn.addEventListener('click', () => this.resetStats());
        this.themeToggle.addEventListener('click', () => this.toggleTheme());

        // Modal events
        this.playAgainBtn.addEventListener('click', () => this.playAgain());
        this.closeModalBtn.addEventListener('click', () => this.closeModal());
        
        // Close modal when clicking outside
        this.winModal.addEventListener('click', (e) => {
            if (e.target === this.winModal) this.closeModal();
        });
    }

    handleCellClick(cell) {
        const index = parseInt(cell.dataset.index);
        
        if (!this.gameActive || this.board[index] !== '') {
            return;
        }

        // Make player move
        this.makeMove(index);
        
        // Check for game end
        if (this.checkGameEnd()) {
            return;
        }

        // Computer's turn in PVC mode
        if (this.gameMode === 'pvc' && this.gameActive) {
            setTimeout(() => {
                this.makeComputerMove();
            }, 500);
        }
    }

    makeMove(index) {
        this.board[index] = this.currentPlayer;
        this.cells[index].textContent = this.currentPlayer;
        this.cells[index].classList.add(this.currentPlayer.toLowerCase());
        
        // Add visual feedback
        this.addCellAnimation(this.cells[index]);
    }

    makeComputerMove() {
        if (!this.gameActive) return;

        let move;
        
        switch (this.difficulty) {
            case 'easy':
                move = this.getRandomMove();
                break;
            case 'medium':
                move = Math.random() < 0.7 ? this.getBestMove() : this.getRandomMove();
                break;
            case 'hard':
                move = this.getBestMove();
                break;
            default:
                move = this.getRandomMove();
        }

        if (move !== -1) {
            this.makeMove(move);
            this.checkGameEnd();
        }
    }

    getRandomMove() {
        const availableMoves = this.board
            .map((cell, index) => cell === '' ? index : -1)
            .filter(index => index !== -1);
        
        return availableMoves.length > 0 
            ? availableMoves[Math.floor(Math.random() * availableMoves.length)]
            : -1;
    }

    getBestMove() {
        let bestScore = -Infinity;
        let bestMove = -1;

        for (let i = 0; i < 9; i++) {
            if (this.board[i] === '') {
                this.board[i] = 'O';
                let score = this.minimax(this.board, 0, false);
                this.board[i] = '';
                
                if (score > bestScore) {
                    bestScore = score;
                    bestMove = i;
                }
            }
        }

        return bestMove;
    }

    minimax(board, depth, isMaximizing) {
        // Check for terminal states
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
            let bestScore = Infinity;
            for (let i = 0; i < 9; i++) {
                if (board[i] === '') {
                    board[i] = 'X';
                    let score = this.minimax(board, depth + 1, true);
                    board[i] = '';
                    bestScore = Math.min(score, bestScore);
                }
            }
            return bestScore;
        }
    }

    checkWinner(board, player) {
        return this.winningCombinations.some(combination => {
            return combination.every(index => board[index] === player);
        });
    }

    isBoardFull(board) {
        return board.every(cell => cell !== '');
    }

    checkGameEnd() {
        // Check for winner
        if (this.checkWinner(this.board, this.currentPlayer)) {
            this.endGame('win');
            return true;
        }

        // Check for draw
        if (this.isBoardFull(this.board)) {
            this.endGame('draw');
            return true;
        }

        // Switch player
        this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
        this.updateDisplay();
        return false;
    }

    endGame(result) {
        this.gameActive = false;
        
        let winner = null;
        let message = '';

        if (result === 'win') {
            winner = this.currentPlayer;
            this.highlightWinningCells();
            message = `Player ${winner} wins!`;
            
            if (winner === 'X') {
                this.stats.playerXWins++;
            } else {
                this.stats.playerOWins++;
            }
        } else {
            message = "It's a draw!";
            this.stats.draws++;
        }

        // Add to game history
        this.addToHistory(winner, result);
        
        // Update stats
        this.updateStats();
        this.saveGameData();
        
        // Show win modal
        this.showWinModal(winner, message);
    }

    highlightWinningCells() {
        const winningCombo = this.winningCombinations.find(combination => {
            return combination.every(index => this.board[index] === this.currentPlayer);
        });

        if (winningCombo) {
            winningCombo.forEach(index => {
                this.cells[index].classList.add('winning');
            });
        }
    }

    addCellAnimation(cell) {
        cell.style.transform = 'scale(1.1)';
        setTimeout(() => {
            cell.style.transform = 'scale(1)';
        }, 150);
    }

    setGameMode(mode) {
        this.gameMode = mode;
        
        // Update active button
        this.modeButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.mode === mode) {
                btn.classList.add('active');
            }
        });

        // Show/hide difficulty selection
        if (mode === 'pvc') {
            this.difficultySelection.style.display = 'block';
        } else {
            this.difficultySelection.style.display = 'none';
        }

        this.newGame();
    }

    setDifficulty(difficulty) {
        this.difficulty = difficulty;
        
        // Update active button
        this.difficultyButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.difficulty === difficulty) {
                btn.classList.add('active');
            }
        });
    }

    newGame() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        
        // Clear board
        this.cells.forEach(cell => {
            cell.textContent = '';
            cell.classList.remove('x', 'o', 'winning');
        });
        
        this.updateDisplay();
        this.gameMessageElement.textContent = '';
    }

    updateDisplay() {
        const playerName = this.currentPlayer === 'X' ? 'Player X' : 'Player O';
        const icon = this.currentPlayer === 'X' ? 'fas fa-user' : 'fas fa-user-friends';
        
        this.currentPlayerElement.innerHTML = `
            <i class="${icon}"></i> ${playerName}'s Turn
        `;
    }

    updateStats() {
        this.playerXWinsElement.textContent = this.stats.playerXWins;
        this.playerOWinsElement.textContent = this.stats.playerOWins;
        this.drawsElement.textContent = this.stats.draws;
    }

    addToHistory(winner, result) {
        const gameResult = result === 'win' ? `Player ${winner} won` : 'Draw';
        const timestamp = new Date().toLocaleTimeString();
        
        this.gameHistory.unshift({
            result: gameResult,
            time: timestamp
        });

        // Keep only last 10 games
        if (this.gameHistory.length > 10) {
            this.gameHistory.pop();
        }

        this.updateHistoryDisplay();
    }

    updateHistoryDisplay() {
        this.historyList.innerHTML = this.gameHistory.map(game => `
            <div class="history-item">
                <span class="history-result">${game.result}</span>
                <span class="history-time">${game.time}</span>
            </div>
        `).join('');
    }

    showWinModal(winner, message) {
        this.winTitle.textContent = winner ? 'Winner!' : 'Game Over!';
        this.winnerText.textContent = message;
        
        if (winner) {
            this.winnerDisplay.innerHTML = `
                <i class="fas fa-trophy"></i>
                <span>${message}</span>
            `;
        } else {
            this.winnerDisplay.innerHTML = `
                <i class="fas fa-handshake"></i>
                <span>${message}</span>
            `;
        }
        
        this.winModal.style.display = 'block';
    }

    closeModal() {
        this.winModal.style.display = 'none';
    }

    playAgain() {
        this.closeModal();
        this.newGame();
    }

    resetStats() {
        if (confirm('Are you sure you want to reset all statistics?')) {
            this.stats = {
                playerXWins: 0,
                playerOWins: 0,
                draws: 0
            };
            this.gameHistory = [];
            this.updateStats();
            this.updateHistoryDisplay();
            this.saveGameData();
        }
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Update theme button icon
        const icon = this.themeToggle.querySelector('i');
        if (newTheme === 'dark') {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    }

    loadGameData() {
        // Load stats
        const savedStats = localStorage.getItem('ticTacToeStats');
        if (savedStats) {
            this.stats = JSON.parse(savedStats);
        }

        // Load game history
        const savedHistory = localStorage.getItem('ticTacToeHistory');
        if (savedHistory) {
            this.gameHistory = JSON.parse(savedHistory);
        }

        // Load theme
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        
        // Update theme button icon
        const icon = this.themeToggle.querySelector('i');
        if (savedTheme === 'dark') {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    }

    saveGameData() {
        localStorage.setItem('ticTacToeStats', JSON.stringify(this.stats));
        localStorage.setItem('ticTacToeHistory', JSON.stringify(this.gameHistory));
    }

    // Utility methods for game analysis
    getAvailableMoves() {
        return this.board
            .map((cell, index) => cell === '' ? index : -1)
            .filter(index => index !== -1);
    }

    isWinningMove(index, player) {
        const boardCopy = [...this.board];
        boardCopy[index] = player;
        return this.checkWinner(boardCopy, player);
    }

    getBlockingMove() {
        const opponent = this.currentPlayer === 'X' ? 'O' : 'X';
        for (let i = 0; i < 9; i++) {
            if (this.board[i] === '' && this.isWinningMove(i, opponent)) {
                return i;
            }
        }
        return -1;
    }
}

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.game = new TicTacToe();
});

// Prevent context menu on game board
document.addEventListener('contextmenu', (e) => {
    if (e.target.closest('.game-board')) {
        e.preventDefault();
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === 'n' || e.key === 'N') {
        window.game.newGame();
    } else if (e.key === 'Escape') {
        window.game.closeModal();
    }
}); 