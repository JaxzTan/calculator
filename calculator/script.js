let buttonArr = Array.from(document.querySelectorAll(".btn"));
let zeroButton = document.querySelector(".zero-btn");
let display = document.querySelector(".display");
let historyDisplay = document.querySelector(".history");

const OPERATORS = "+-*/";
let displayed = "0";
let stored = "";
let currOperator = "";
let equalPressed = false;
let history = "0";

// current logic after press equal it will reset the display when number is pressed
function updateDisplays()
{
    display.textContent = displayed;
    historyDisplay.textContent = history;
}

function handleOperation()
{
    if (displayed === "0" && stored === "")
		return "0";
    if (stored === "")
		return displayed;
    
    if (!equalPressed)
        if (currOperator)
            history = `${stored} ${currOperator} ${displayed} =`;
    
    let result;
    switch (currOperator)
	{
        case "+":
			result = Number(stored) + Number(displayed);
			break;
        case "-":
			result = Number(stored) - Number(displayed);
			break;
        case "*":
			result = Number(stored) * Number(displayed);
			break;
        case "/":
            if (Number(displayed) === 0) return "Error";
            result = Number(stored) / Number(displayed); break;
        default:
			return displayed;
    }
    return result;
}

function handleOperands(currVal)
{
	// hanndle first operand input
    if (currOperator === "")
	{
        if (displayed === "0")
		{
			if (currVal === ".") // handle decimal
                displayed = "0."
            else if (currVal !== "0")
                displayed = currVal;
        }
		else
		{
			//error check for multiple decimals
            if (currVal === "." && displayed.includes("."))
                return;
			// append number or decimal
            if (!equalPressed)
                displayed += currVal;
			// reset display if equal was previously pressed
            else
			{
                displayed = currVal;
                equalPressed = false;
				historyDisplay.textContent = "0";
            }
        }
    }
	else
	{
        if (stored === "")
		{
            stored = displayed;
            history = `${stored} ${currOperator}`;
            if (displayed === "0")
			{
                if (currVal === ".")
                    displayed = "0."
                else if (currVal !== "0")
                    displayed = currVal;
                else
                    displayed = "0";
            }
			else
			{
                if (currVal === "." && displayed.includes(".")) return;
                displayed += currVal;
            }
        }
		else
		{
            if (displayed === "0")
			{
                if (currVal === ".")
                    displayed = "0.";
                else if (currVal !== "0")
                    displayed = currVal;
            }
			else
			{
                if (currVal === "." && displayed.includes(".")) return;
                displayed += currVal;
            }
        }
    }
}

buttonArr.forEach(button =>
{
    button.addEventListener("click", (e) =>
	{
        const val = String(e.target.textContent);

        switch (val)
		{
            case "AC":
                displayed = "0";
                stored = "";
                currOperator = "";
                equalPressed = false;
                history = "0";
                break;

            case "DEL":
                displayed = displayed.substring(0, displayed.length - 1);
                if (displayed.length == 0)
					displayed = "0";
                break;

            case "%":
                displayed = String(displayed / 100);
                break;

            case "=":
            	if (currOperator && stored && !equalPressed)
            	{
            	    const result = handleOperation();
            	    displayed = String(result);
            	    equalPressed = true;
            	    currOperator = "";
            	    stored = "";
            	}
                break;
            default:
                if (OPERATORS.includes(val))
				{
                    if (currOperator !== "" && stored !== "" && !equalPressed)
					{
                        displayed = String(handleOperation());
                        stored = displayed;
                    }
					else if (!equalPressed)
                        stored = displayed;
                    
                    currOperator = val;
                    displayed = "0";
                    equalPressed = false;
                    
                    if (stored) 
                        history = `${stored} ${currOperator}`;
                }
				else
				{
                    if (currOperator !== "" && displayed === "0" && val !== ".")
                        displayed = val;
                    else
                        handleOperands(val);
                }
        }
        
        if (displayed.length > 10)
            displayed = displayed.substring(0, 10);
        updateDisplays();
	});
});

zeroButton.addEventListener("click", (e) => {
    const val = String(e.target.textContent);
    
    if (currOperator !== "" && displayed === "0")
		displayed = val;
    else
        handleOperands(val);
    
    if (displayed.length > 10) displayed = displayed.substring(0, 10);
    updateDisplays();
});
