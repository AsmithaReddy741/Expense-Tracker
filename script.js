let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let budget = localStorage.getItem("budget") || 0;

function saveData() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function addExpense() {
    let name = document.getElementById("name").value;
    let amount = parseFloat(document.getElementById("amount").value);
    let category = document.getElementById("category").value;
    let date = document.getElementById("date").value;

    if (!name || !amount || !date) {
        alert("Fill all fields");
        return;
    }

    expenses.push({ name, amount, category, date });
    saveData();
    renderTable();
    updateSummary();
    updateCharts();
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    saveData();
    renderTable();
    updateSummary();
    updateCharts();
}

function editExpense(index) {
    let exp = expenses[index];

    document.getElementById("name").value = exp.name;
    document.getElementById("amount").value = exp.amount;
    document.getElementById("category").value = exp.category;
    document.getElementById("date").value = exp.date;

    deleteExpense(index);
}

function renderTable() {
    let table = document.getElementById("expenseTable");
    table.innerHTML = "";

    expenses.forEach((exp, index) => {
        table.innerHTML += `
        <tr>
            <td>${exp.name}</td>
            <td>₹${exp.amount}</td>
            <td>${exp.category}</td>
            <td>${exp.date}</td>
            <td>
                <button onclick="editExpense(${index})">Edit</button>
                <button onclick="deleteExpense(${index})">Delete</button>
            </td>
        </tr>`;
    });
}

function updateSummary() {
    let total = expenses.reduce((sum, e) => sum + e.amount, 0);

    document.getElementById("totalExpense").innerText =
        "Total: ₹" + total;

    if (budget > 0) {
        let remaining = budget - total;

        document.getElementById("budgetInfo").innerText =
            `Budget Left: ₹${remaining}`;

        if (remaining < 0) {
            alert("⚠ Budget Exceeded!");
        }
    }
}

function setBudget() {
    budget = document.getElementById("budgetLimit").value;
    localStorage.setItem("budget", budget);
    updateSummary();
}

let pieChart, barChart;

function updateCharts() {
    let categoryMap = {};

    expenses.forEach(e => {
        categoryMap[e.category] = (categoryMap[e.category] || 0) + e.amount;
    });

    let labels = Object.keys(categoryMap);
    let data = Object.values(categoryMap);

    if (pieChart) pieChart.destroy();
    if (barChart) barChart.destroy();

    pieChart = new Chart(document.getElementById("pieChart"), {
        type: "pie",
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: ["red","blue","green","orange","purple","pink"]
            }]
        }
    });

    barChart = new Chart(document.getElementById("barChart"), {
        type: "bar",
        data: {
            labels: labels,
            datasets: [{
                label: "Expenses",
                data: data,
                backgroundColor: "blue"
            }]
        }
    });
}

// INITIAL LOAD
renderTable();
updateSummary();
updateCharts();