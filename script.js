class Cell extends HTMLElement {
    #rowId
    #colId
    // ocupied by player1: "1" ocupied by player2: "2"
    #state

    constructor(row, col) {
        super();
        this.#state = 0;
        this.#rowId = row;
        this.#colId = col;
    }

    connectedCallback() {
        this.classList.add("cell")
        this.addEventListener("click", () => {
            this.#handleClick();  
        });
    }

    #handleClick() {
        this.dispatchEvent(new CustomEvent("cell-click", {
            detail: this,
            bubbles: true
        }));
    }

    setState(player) {
        this.#state = player;
        if (player === 1) {
            this.classList.add("player-1");
        } else {
            this.classList.add("player-2");
        }
    }

    getState() {
        return this.#state;
    }

    getColumn() {
        return this.#colId;
    }


}

class Grid extends HTMLElement {
    #cellGrid = [];

    constructor() {
        super();
    }   

    connectedCallback() {
        this.classList.add("grid-box");
        this.#buildCells();
        // this.#cellGrid = Array.from({length: 6}, () => Array(7).fill(0));
    }    

    #buildCells() {
        for (let i = 0; i < 6; ++i) {
            const currentRow = [];
            for (let j = 0; j < 7; ++j) {
                const cell = new Cell(i, j);
                currentRow.push(cell);
                this.appendChild(cell);       
            }
            this.#cellGrid.push(currentRow);
        }
    }

    isFullColumn(column) {
        if (this.#cellGrid[0][column].getState() !== 0) {
            return true;
        }
        return false;
    }

    checkWin(player) {
        for (let row = 0; row < 6; row++) {
            for (let col = 0; col < 4; col++) {
                if (this.#cellGrid[row][col] === player &&
                    this.#cellGrid[row][col + 1] === player &&
                    this.#cellGrid[row][col + 2] === player &&
                    this.#cellGrid[row][col + 3] === player) {
                    return true;
                }
            }
        }
        return false;
    }

    handleTurn(column, player) {
        for (let i = 5; i >= 0; --i) {
            const cell = this.#cellGrid[i][column];
            if (cell.getState() === 0) {
                cell.setState(player);
                return;
            }
        }
    }
}

class Game {
    #board
    #currentPlayer
    #session

    constructor() {
        this.#board = new Grid();
        this.#board.addEventListener("cell-click", (event) => {
            this.#playerClickEvent(event.detail);
        });
        document.getElementById("table-content").appendChild(this.#board);
        this.#session = true;
        this.#currentPlayer = 1;
        
    }

    #playerClickEvent(cell) {
        if (cell.getState() !== 0 || this.#board.isFullColumn(cell.getColumn()) || !this.#session) {
            return;
        }
        this.#board.handleTurn(cell.getColumn(), this.#currentPlayer);
        if  (this.#board.checkWin(this.#currentPlayer)) {
            alert(`Player ${this.#currentPlayer} wins!`);
            this.#session = false;
        }       
        this.#changePlayer();
    }    

    #changePlayer() {
        if (this.#currentPlayer == 1) {
            this.#currentPlayer = 2;
        } else {
            this.#currentPlayer = 1;
        }
    }
}   

window.customElements.define("cell-element", Cell);
window.customElements.define("grid-element", Grid);

new Game();
