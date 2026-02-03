let	buttonArr = Array.from(document.querySelectorAll(".btn"));
let	zeroButton = document.querySelector(".zero-btn");
let	display = document.querySelector(".display");

const	OPERATORS = "+-*/";
let	displayed = "0";
let	stored = "";
let	currOperator = "";
let	equalPressed = false;

function clearscreen()
{
	displayed = "0";
	stored = "";
	currOperator = "";
	equalPressed = false;
	display.textContent = displayed;
}

function calculate()
{
	const operations = {
		"+": Number(stored) + Number(displayed),
		"-": Number(stored) - Number(displayed),
		"*": Number(stored) * Number(displayed),
		"/": Number(stored) / Number(displayed)
	};
	
	displayed = String(operations[currOperator]);
	equalPressed = true;
	stored = "";
	currOperator = "";
}

function handleNumber(val)
{
	if (equalPressed) displayed = val;
	else if (displayed === "0") displayed = val;
	else displayed += val;
	equalPressed = false;
}

function handleDecimal()
{
	if (!displayed.includes(".")) displayed += ".";
}

function handleOperator(val)
{
	stored = displayed;
	currOperator = val;
	displayed = "0";
}

function handleEqual()
{
	calculate();
}

function handleInput(val)
{
	if (!isNaN(val)) handleNumber(val);
	else if (val === ".") handleDecimal();
	else if (OPERATORS.includes(val)) handleOperator(val);
	else if (val === "=") handleEqual();
	
	display.textContent = displayed;
}

buttonArr.forEach(btn => {
	btn.addEventListener("click", e => handleInput(e.target.textContent));
});

zeroButton.addEventListener("click", e => handleInput(e.target.textContent));