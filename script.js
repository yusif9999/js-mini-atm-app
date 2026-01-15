// ATM Application

/*
    1. View Balance
    2. Deposit Money
    3. Withdraw Money
    4. Exit
*/

let selectedOption = prompt("Please select the operation you want to perform:\n\n" + "1. View Balance\n" + "2. Deposit Money\n" + "3. Withdraw Money\n" + "4. Exit");

let balance = 1000; // 1000 TL
// TL = Turkish Lira

if (selectedOption === null) {
    alert("Transaction cancelled.");
} else if(selectedOption.trim() === "" || isNaN(selectedOption)) {
    alert("Invalid input. Please enter a numerical value.");
} else {
    selectedOption = Number(selectedOption);
    switch (selectedOption) {
        case 1:
            if (balance >= 0) {
                alert("Your current balance: " + balance + " TL");
            } else {
                alert("Error: Balance cannot be negative.");
            }
            break;
        case 2:
            let depositAmount = prompt("Enter the amount you want to deposit:");
            if (depositAmount === null) {
                alert("Transaction cancelled.");
            } else if(depositAmount.trim() === "" || isNaN(depositAmount) || Number(depositAmount) <= 0){
                alert("Invalid input. Please enter a positive numerical value.");
            } else {
                if (Number(depositAmount) <= 200000) {
                    balance += Number(depositAmount);
                    alert("Deposit successful. Your current balance: " + balance + " TL");
                } else {
                    alert("Monthly deposit limit is 200,000 TL.");
                }
            }
            break;
        case 3:
            let withdrawAmount = prompt("Enter the amount you want to withdraw:");
            if (withdrawAmount === null) {
                alert("Transaction cancelled.");
            } else if(withdrawAmount.trim() === "" || isNaN(withdrawAmount) || Number(withdrawAmount) <= 0){
                alert("Invalid input. Please enter a positive numerical value.");
            } else {
                if (Number(withdrawAmount) <= balance) {
                    if (Number(withdrawAmount) <= 200000) {
                        balance -= Number(withdrawAmount);
                        alert("Withdrawal successful. Your current balance: " + balance + " TL");
                    } else {
                        alert("Monthly withdrawal limit is 200,000 TL.");
                    }
                } else {
                    alert("Insufficient funds.");
                }
            }
            break;
        case 4:
            alert("Logged out. Have a nice day!");
            break
        default:
            alert("Invalid operation selection. Please enter a value between 1-4.");
            break;
    }
}