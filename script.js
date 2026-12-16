class Cell extends HTMLElement {
    #rowId
    #colId

    constructor(row, col) {
        super();
        this.#rowId = row;
        this.#colId = col;
    }

    connectedCallback() {
        this.classList.add("cell")
    }
}

class Grid extends HTMLElement {
    #cells

    constructor() {
        super();
    }

    connectedCallback() {
        this.classList.add("grid-box");
        this.#buildCells();
    }    

    #buildCells() {
        for (let i = 0; i < 6; ++i) {
            for (let j = 0; j < 7; ++j) {
                const cell = new Cell(i, j);
                this.appendChild(cell);       
            }
        }
    }
}

window.customElements.define("cell-element", Cell);
window.customElements.define("grid-element", Grid);

document.getElementById("table-content").appendChild(new Grid());