// Secure Bank - Banking Utilities


// --------------------------------------------------
// 1. Variables and Scope
// --------------------------------------------------

// var can be redeclared and has function scope
var bankName = "Secure Bank";

// let has block scope
let minimumAge = 18;

// const value cannot be changed
const minimumIncome = 20000;


// --------------------------------------------------
// 2. Loan Eligibility
// --------------------------------------------------

function checkLoanEligibility() {

    // Getting input values
    let age = Number(document.getElementById("age").value);
    let income = Number(document.getElementById("income").value);

    // Relational and logical operators
    if (age >= minimumAge && income >= minimumIncome) {

        document.getElementById("loanResult").innerHTML =
            "Loan Eligibility: Eligible for Loan";

    } else {

        document.getElementById("loanResult").innerHTML =
            "Loan Eligibility: Not Eligible for Loan";
    }
}


// --------------------------------------------------
// 3. EMI Calculation
// --------------------------------------------------

function calculateEMI() {

    let principal = Number(document.getElementById("loanAmount").value);
    let annualRate = Number(document.getElementById("rate").value);
    let years = Number(document.getElementById("years").value);

    // Convert annual interest rate into monthly rate
    let monthlyRate = annualRate / 12 / 100;

    // Convert years into months
    let months = years * 12;

    let emi;

    // Conditional statement
    if (monthlyRate == 0) {

        emi = principal / months;

    } else {

        emi = (principal * monthlyRate *
            Math.pow(1 + monthlyRate, months)) /
            (Math.pow(1 + monthlyRate, months) - 1);
    }

    document.getElementById("emiResult").innerHTML =
        "Monthly EMI = ₹" + emi.toFixed(2);
}


// --------------------------------------------------
// 4. Simple Interest Calculation
// --------------------------------------------------

function calculateInterest() {

    let principal = Number(document.getElementById("principal").value);
    let rate = Number(document.getElementById("interestRate").value);
    let time = Number(document.getElementById("time").value);

    // Arithmetic operators
    let interest = (principal * rate * time) / 100;

    let totalAmount = principal + interest;

    document.getElementById("interestResult").innerHTML =
        "Simple Interest = ₹" + interest +
        "<br>Total Amount = ₹" + totalAmount;
}


// --------------------------------------------------
// 5. Switch Statement
// --------------------------------------------------

function showAccountType() {

    let account = Number(document.getElementById("accountType").value);

    switch (account) {

        case 1:
            document.getElementById("accountResult").innerHTML =
                "Selected Account: Savings Account";
            break;

        case 2:
            document.getElementById("accountResult").innerHTML =
                "Selected Account: Current Account";
            break;

        case 3:
            document.getElementById("accountResult").innerHTML =
                "Selected Account: Salary Account";
            break;

        default:
            document.getElementById("accountResult").innerHTML =
                "Invalid Account Type";
    }
}


// --------------------------------------------------
// 6. Function with Parameter and Return Value
// --------------------------------------------------

function calculateAnnualInterest(amount, rate) {

    let interest = (amount * rate) / 100;

    return interest;
}


// --------------------------------------------------
// 7. For Loop - Interest Table
// --------------------------------------------------

function generateInterestTable() {

    let principal = 10000;
    let rate = 5;
    let result = "";

    result += "Year &nbsp;&nbsp; Interest<br>";

    // For loop
    for (let year = 1; year <= 5; year++) {

        let interest = calculateAnnualInterest(
            principal,
            rate * year
        );

        result += year + "&nbsp;&nbsp;&nbsp;&nbsp;" +
            "₹" + interest + "<br>";
    }

    document.getElementById("tableResult").innerHTML = result;
}


// --------------------------------------------------
// 8. While Loop Example
// --------------------------------------------------

let balance = 1000;
let count = 1;

while (count <= 3) {

    balance = balance + 100;
    count++;
}


// --------------------------------------------------
// 9. Do-While Loop Example
// --------------------------------------------------

let transaction = 1;

do {

    transaction++;

} while (transaction <= 3);