const form = document.querySelector("form");
const table = document.querySelector("tbody");
const totalExpense = document.querySelector("#total-expenses");
const numberOfExpenses = document.querySelector("#number-of-expenses");
const averageExpense = document.querySelector("#average-expenses");
const earnings = document.querySelector("#earnings");


let expenses = [
  { title: "Pilau", category: "food",  amount: 300 },
  { title: "Matatu Fare", category: "transport", amount: 150 },
  { title: "Data", category: "internet", amount: 300 }
];

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = document.querySelector("#title").value;
  const category = document.querySelector("#category").value;
  const amount = Number(document.querySelector("#amount").value);

  const expense = { id: Date.now(), title, category, amount };
  expenses = [...expenses, expense];

  drawExpenses(expenses);
  form.reset();
});

const drawExpenses = (expenses) => {
  table.innerHTML = "";
  expenses.forEach(expense => {
    const row = document.createElement("tr");
    row.innerHTML = `<td>${expense.title}</td><td>${expense.category}</td><td>${expense.category}</td>
    <td>${expense.amount}</td>`;
    table.append(row);
})
    const total = expenses.reduce((sum, item) => sum + item.amount,0);
    totalExpense.textContent = total;
    numberOfExpenses.textContent = expenses.length;
    const average = total / expenses.length;
    averageExpense.textContent = average;
};

drawExpenses(expenses);

earnings.addEventListener("submit", (event) => {
  event.preventDefault; 
  table.innerHTML = "";
  drawExpenses();
  earnings.value;
});
