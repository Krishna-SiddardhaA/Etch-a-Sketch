function createGrid(n){

    const container = document.querySelector('.container');

    for(let row = 0; row < n; row++){
        for(let col = 0; col < n; col++){

            const square = document.createElement('div');
            square.classList.add('square');

            let squareSize = 100/n;
            square.style.width = squareSize + "%";
            square.style.height = squareSize + "%";

            square.addEventListener("mouseover", function(){
                square.style.backgroundColor = "#170f0b";
            });
            container.appendChild(square);
        }
    }
}

const resize = document.querySelector("#resize");
resize.addEventListener("click", function(){
    let userinput = prompt("Enter new grid size (max 100): ");
    userinput = parseInt(userinput);

    if(userinput > 100){
        alert("Too BIgg");
    }
    else if (userinput > 0){
        const container = document.querySelector('.container');
        container.innerHTML = "";
        createGrid(userinput);

    }
});


createGrid(16);