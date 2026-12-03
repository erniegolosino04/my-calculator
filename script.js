const display = document.getElementById('display');

function appendToDisplay(input){
    if (display.value === "Error") display.value = "";
    display.value += input;
}

function clearDisplay(){
    display.value = "";
}

function deleteLast(){
    if (display.value === "Error") display.value = "";
    display.value = display.value.slice(0,-1);
}

function calculate(){
    if (display.value === "") return;
    try {
        // "××" would act as a power and "÷÷" would start a comment
        if (/××|÷÷/.test(display.value)) throw new Error("Invalid input");

        const expression = display.value
            .replace(/×/g, '*')
            .replace(/÷/g, "/")
            .replace(/−/g, " - ")
            .replace(/(?<![\d.])0+(?=\d)/g, ""); // remove leading zeros
        const result = eval(expression);
        display.value = Number.isFinite(result) ? result : "Error";
    } catch {
        display.value = "Error";
    }
}