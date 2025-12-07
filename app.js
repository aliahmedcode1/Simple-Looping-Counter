
let count = 0;
      
let displayElement = document.getElementById('display');

function updateDisplay() {
    displayElement.innerText = count;
}


function increment() {
    if (count === 3) {
        count = 0; 
    } else {
        count++;
    }
    updateDisplay();
}

function decrement() {
    if (count > 0) {
        count--;
    }
    updateDisplay();
}
function reset() {
    count = 0;
    updateDisplay();
}