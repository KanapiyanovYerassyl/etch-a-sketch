const mainGrid = document.querySelector("#sketch-screen");
const sizeSlider = document.querySelector("#sizeSlider");
const sizeValue = document.querySelector("#sizeValue");
let isDrawing = false;

function createGrid(value){
    let rows=value;
    let columns=value;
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
createGrid(16);

sizeSlider.addEventListener("change", function(){
    while(mainGrid.firstChild){
        mainGrid.removeChild(mainGrid.firstChild);
    };

    sizeValue.textContent = this.value + " x " + this.value;
    createGrid(this.value);
}) 


mainGrid.addEventListener("mousedown",function(event){
    if (event.button === 0){    
        isDrawing = true;
    }
})

mainGrid.addEventListener("mouseup", function(event){
    isDrawing = false;
})

mainGrid.addEventListener("mouseover", function(event){
    if (isDrawing && event.target.classList.contains("row")) {
        event.target.style.backgroundColor = 
            `rgb(${Math.floor(Math.random()*256)},
                 ${Math.floor(Math.random()*256)},
                 ${Math.floor(Math.random()*256)})`;
    }
});



