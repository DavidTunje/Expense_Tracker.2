const form = document.querySelector("form");

form.addEventListener("submit", (event) => {
event.preventDefault();
console.log("submitted");

const title = document.querySelector("#title").value;
const amount = Number(document.querySelector("#amount").value);
const category = document.querySelector("#category").value;

const expense = { id: Date.now(), title, amount, category};
console.log(expense);

const row = document.createElement("tr");
row.innerHTML = `<td>${expense.title}</td><td>${expense.amount}</td><td>${expense.category}</td>`;
document.querySelector("tbody").append(row);
form.reset();
});





