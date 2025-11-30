// Игра крестики нолики 
let gameBoard = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
let currentPlayer = 'X';
let gameActive = true;

const winningCombo = [
    [0, 1, 2], 
    [3, 4, 5], 
    [6, 7, 8], 
    [0, 3, 6], 
    [1, 4, 7], 
    [2, 5, 8], 
    [0, 4, 8], 
    [2, 4, 6]  
];

function showBoard() {
    let board = `
    ${gameBoard[0]} | ${gameBoard[1]} | ${gameBoard[2]}
    ---------
    ${gameBoard[3]} | ${gameBoard[4]} | ${gameBoard[5]}
    ---------
    ${gameBoard[6]} | ${gameBoard[7]} | ${gameBoard[8]}
    `;
    return board;
}
function checkWin() {
    for(let combo of winningCombo){
        const a = gameBoard[combo[0]];
        const b = gameBoard[combo[1]];
        const c = gameBoard[combo[2]];
        if(a === b && b === c) {
            return true;
        }
    }
    return false;
}
function checkDraw() {
    return !gameBoard.some(space => space !== 'X' && space !== 'O');
}
function makeMove(position) {
    const index = position - 1;
    
    if (index < 0 || index > 8) {
        alert('Неверная позиция! Выбери число от 1 до 9');
        return false;
    }
    if (gameBoard[index] === 'X' || gameBoard[index] === 'O') {
        alert('Эта клетка уже занята!');
        return false;
    }
    gameBoard[index] = currentPlayer;
    return true;
}
function switchPlayer() {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
}
function newGame() {
    gameBoard = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
    currentPlayer = 'X';
    gameActive = true;
}
function startGame() {
    alert('Добро пожаловать в Крестики-Нолики!\n\nПравила: игроки по очереди ставят X и O.\nВыбирайте клетку, вводя число от 1 до 9.');
    
    while (gameActive) {
        let move = prompt(`${showBoard()}\n\nХод игрока ${currentPlayer}.\nВыбери клетку (1-9):`);
        
        if (move === null) {
            if (confirm('Хочешь выйти из игры?')) {
                alert('Спасибо за игру!');
                break;
            }
            continue;
        }
        const position = parseInt(move);
        if (!makeMove(position)) {
            continue;
        }
        if (checkWin()) {
            alert(`${showBoard()}\n\n🎉 Игрок ${currentPlayer} победил! 🎉`);
            gameActive = false;
            
            if (confirm('Хотите сыграть еще раз?')) {
                newGame();
                continue;
            } else {
                alert('Спасибо за игру!');
                break;
            }
        }
        if (checkDraw()) {
            alert(`${showBoard()}\n\n🤝 Ничья! 🤝`);
            gameActive = false;
            
            if (confirm('Хотите сыграть еще раз?')) {
                newGame();
                continue;
            } else {
                alert('Спасибо за игру!');
                break;
            }
        }
        switchPlayer();
    }
}

startGame();