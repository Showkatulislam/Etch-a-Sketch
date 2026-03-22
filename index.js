const boardElement = document.querySelector(".board");

function initBoard(size = 8) {
    boardElement.innerHTML = ""; // clear old grid

    const cellSize = boardElement.clientWidth / size;

    for (let i = 0; i < size; i++) {
        const boardRowElement = document.createElement("div");
        boardRowElement.classList.add("board-row");
        boardRowElement.style.width = "100%";
        boardRowElement.style.height = `${cellSize}px`;
        boardElement.appendChild(boardRowElement);

        for (let j = 0; j < size; j++) {
            const cellboardElement = document.createElement("div");
            cellboardElement.classList.add("board-cell"); // add class
            cellboardElement.style.width = `${cellSize}px`;
            cellboardElement.style.height = `100%`;
            cellboardElement.style.border = "1px solid #ddd";

            // Hover drawing effect
            cellboardElement.addEventListener("mouseenter", () => {
                cellboardElement.style.backgroundColor = "black";
            });

            boardRowElement.appendChild(cellboardElement);
        }
    }
}

function clearDraw() {
    const allCells = document.querySelectorAll(".board-cell");
    allCells.forEach(cell => {
        cell.style.backgroundColor = ""; // reset color
    });
}

function controlSizeOfGrid() {
    const gridSize = parseInt(prompt("Enter Grid Size (8 - 100):", 16));

    if (isNaN(gridSize) || gridSize < 8 || gridSize > 100) {
        alert("Enter a valid number between 8 and 100");
        return;
    }

    initBoard(gridSize);
}

// Initialize default grid
initBoard(16);