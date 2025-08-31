let result = document.getElementById("result");
let buttons = document.querySelectorAll(".button");
let string = "";

buttons.forEach((button) => {
    button.addEventListener("click", (e) => {
        let buttonText = e.target.innerHTML;
        
        result.focus();

        if (buttonText === "=") {
            try {
                let finalString = result.value.replace(/÷/g, '/').replace(/×/g, '*');
                result.value = eval(finalString);
                string = result.value;
            } catch (error) {
                result.value = "Error";
                string = "";
            }
        } else if (buttonText === "AC") {
            string = "";
            result.value = string;
        } else if (buttonText === "⌫") {
            let cursorPosition = result.selectionStart;
            let currentString = result.value;

            if (cursorPosition > 0) {
                let newString = currentString.substring(0, cursorPosition - 1) + currentString.substring(cursorPosition);
                result.value = newString;
                string = newString;
                
                result.selectionStart = result.selectionEnd = cursorPosition - 1;
            }
        } else {
            let cursorPosition = result.selectionStart;
            let currentString = result.value;

            if (buttonText === "÷") {
                buttonText = "/";
            } else if (buttonText === "×") {
                buttonText = "*";
            }
            
            let newString = currentString.substring(0, cursorPosition) + buttonText + currentString.substring(cursorPosition);
            result.value = newString;
            string = newString;
            
            result.selectionStart = result.selectionEnd = cursorPosition + 1;
        }
    });
});