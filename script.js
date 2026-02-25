const mainGrid = document.querySelector("#sketch-screen");

function createGrid(rows,columns){
    for (let i = 0; i < rows;i++){
        let column = document.createElement('div');
        column.classList.add("column")
        for (let j = 0; j < columns; j++){
            let row = document.createElement('div');
            row.classList.add("row");
            row.style.border = "1px solid black";
            row.style.backgroundColor = "white";
            column.appendChild(row);
        }
        mainGrid.appendChild(column);
    }
}




let a = 20;
let b = 20;

createGrid(a,b);
