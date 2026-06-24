let display =
    document.getElementById("display");

function append(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function backspace(){
    display.value =
        display.value.slice(0,-1);
}

function calculate(){

    try{

        let expression = display.value;

        let result = eval(expression);

        let li =
            document.createElement("li");

        li.innerText =
            expression + " = " + result;

        document.getElementById("history")
            .appendChild(li);

        display.value = result;

    }

    catch{
        display.value = "Error";
    }
}

function toggleDarkMode(){
    document.body.classList.toggle("dark");
}

document.addEventListener("keydown",function(e){

    if(!isNaN(e.key) ||
       "+-*/.%".includes(e.key)){

        append(e.key);
    }

    if(e.key === "Enter"){
        calculate();
    }

    if(e.key === "Backspace"){
        backspace();
    }
});