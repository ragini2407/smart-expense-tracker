let total = 0;

let categoryTotals = {
    Food: 0,
    Travel: 0,
    Shopping: 0,
    Other: 0
};

let chart;

// Load saved data when page opens
window.onload = function () {

    let savedExpenses =
        JSON.parse(localStorage.getItem("expenses")) || [];

    savedExpenses.forEach(expense => {

        addExpenseToList(
            expense.desc,
            expense.amount,
            expense.category
        );

    });
};

// Add Expense Function
function addExpense() {

    let desc = document.getElementById("desc").value;

    let amount = document.getElementById("amount").value;

    let category =
        document.getElementById("category").value;

    // Validation
    if (desc === "" || amount === "") {

        alert("Please fill all fields");

        return;
    }

    // Create object
    let expense = {
        desc: desc,
        amount: amount,
        category: category
    };

    // Get old data
    let expenses =
        JSON.parse(localStorage.getItem("expenses")) || [];

    // Add new expense
    expenses.push(expense);

    // Save again
    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );

    // Show on screen
    addExpenseToList(desc, amount, category);

    // Budget Alert
    let budget =
        document.getElementById("budget").value;

    if (budget !== "" &&
        total > parseInt(budget)) {

        document.getElementById("warning").innerText =
            "⚠️ Budget Exceeded!";

    } else {

        document.getElementById("warning").innerText = "";
    }

    // Clear Inputs
    document.getElementById("desc").value = "";

    document.getElementById("amount").value = "";
}

// Function to display expense
function addExpenseToList(desc, amount, category) {

    total += parseInt(amount);

    categoryTotals[category] += parseInt(amount);

    // Update total
    document.getElementById("total").innerText =
        total;

    // Update summary
    document.getElementById("summary").innerHTML = `
        <h3>Category Summary</h3>

        <p>🍔 Food: ₹${categoryTotals.Food}</p>

        <p>🚗 Travel: ₹${categoryTotals.Travel}</p>

        <p>🛍 Shopping: ₹${categoryTotals.Shopping}</p>

        <p>📦 Other: ₹${categoryTotals.Other}</p>
    `;

    // Update chart
    updateChart();

    // Create list item
    let li = document.createElement("li");

    // Expense text
    let text = document.createElement("span");

    text.innerText =
        `${desc} - ₹${amount} (${category})`;

    // Delete button
    let delBtn = document.createElement("button");

    delBtn.innerText = "❌";

    // Delete functionality
    delBtn.onclick = function () {

        total -= parseInt(amount);

        categoryTotals[category] -= parseInt(amount);

        // Update total
        document.getElementById("total").innerText =
            total;

        // Update summary
        document.getElementById("summary").innerHTML = `
            <h3>Category Summary</h3>

            <p>🍔 Food: ₹${categoryTotals.Food}</p>

            <p>🚗 Travel: ₹${categoryTotals.Travel}</p>

            <p>🛍 Shopping: ₹${categoryTotals.Shopping}</p>

            <p>📦 Other: ₹${categoryTotals.Other}</p>
        `;

        // Update chart
        updateChart();

        // Remove item
        li.remove();

        // Remove from local storage
        let expenses =
            JSON.parse(localStorage.getItem("expenses")) || [];

        expenses = expenses.filter(exp =>
            !(exp.desc === desc &&
              exp.amount === amount &&
              exp.category === category)
        );

        localStorage.setItem(
            "expenses",
            JSON.stringify(expenses)
        );
    };

    // Add text and button
    li.appendChild(text);

    li.appendChild(delBtn);

    // Add to list
    document.getElementById("list").appendChild(li);
}

// Chart Function
function updateChart() {

    let ctx =
        document.getElementById("myChart");

    // Destroy old chart
    if (chart) {

        chart.destroy();
    }

    // Create new chart
    chart = new Chart(ctx, {

        type: "pie",

        data: {

            labels: [
                "Food",
                "Travel",
                "Shopping",
                "Other"
            ],

            datasets: [{

                data: [
                    categoryTotals.Food,
                    categoryTotals.Travel,
                    categoryTotals.Shopping,
                    categoryTotals.Other
                ],

                backgroundColor: [
                    "orange",
                    "blue",
                    "green",
                    "gray"
                ]
            }]
        }
    });
}