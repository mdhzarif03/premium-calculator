const display = document.getElementById("display");
const history = document.getElementById("history");
const buttons = document.querySelectorAll("button[data-value]");
const themeToggle = document.getElementById("themeToggle");

let currentInput = "";
let previousCalculation = "";

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.dataset.value;

        handleInput(value);

    });

});

function handleInput(value){

    switch(value){

        case "C":
            currentInput = "";
            display.textContent = "0";
            history.textContent = "";
            break;

        case "⌫":
            currentInput = currentInput.slice(0,-1);
            display.textContent = currentInput || "0";
            break;

        case "=":

            try{

                let expression = currentInput.replace(/%/g,"/100");

                let result = eval(expression);

                previousCalculation =
                    `${currentInput} = ${result}`;

                history.textContent =
                    previousCalculation;

                currentInput =
                    result.toString();

                animateResult();

                display.textContent =
                    currentInput;

            }catch{

                display.textContent =
                    "Error";

                currentInput = "";

            }

            break;

        default:

            currentInput += value;

            display.textContent =
                currentInput;

    }

}

function animateResult(){

    display.animate(
        [
            {transform:'scale(1.15)'},
            {transform:'scale(1)'}
        ],
        {
            duration:250
        }
    );

}

document.addEventListener("keydown", e => {

    const allowed =
        "0123456789+-*/.%";

    if(allowed.includes(e.key)){

        currentInput += e.key;

        display.textContent =
            currentInput;

    }

    if(e.key === "Backspace"){

        currentInput =
            currentInput.slice(0,-1);

        display.textContent =
            currentInput || "0";

    }

    if(e.key === "Enter"){

        handleInput("=");

    }

    if(e.key === "Escape"){

        handleInput("C");

    }

});

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light");

    themeToggle.textContent =
        document.body.classList.contains("light")
        ? "🌙"
        : "☀";

});