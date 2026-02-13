let expenses = [];
const form = document.getElementById("expenseForm");

form.addEventListener("submit", function(event){
  event.preventDefault();

  const amountValue      = document.getElementById("expenseAmount").value;
  const categoryValue    = document.getElementById("expenseCategory").value;
  const descriptionValue = document.getElementById("expenseDescription").value;
  const DateValue        = document.getElementById("expenseDate").value;

  const newExpenses = {
    amount:      parseFloat(amountValue),
    category:    categoryValue,
    description: descriptionValue,
    date:        DateValue
  };

  expenses.push(newExpenses);

  document.querySelector(".emptyMessage").style.display = "none";

  const expenseList = document.getElementById("expenseList");

  const List = document.createElement("div");
  List.style.minHeight    = "15vh";
  List.style.width        = "500px";
  List.style.background   = "white";
  List.style.borderRadius = "10px";
  List.style.padding      = "10px";     
  List.style.marginBottom = "10px";   
  List.style.color = "Black"
    
  List.innerHTML = `
    <p><strong>${newExpenses.description}</strong></p>
    <p>Category: ${newExpenses.category}</p>
    <p>Amount: ₹${newExpenses.amount}</p>
    <p>Date: ${newExpenses.date}</p>
  `;

  expenseList.appendChild(List);

  
  let total = 0;
  for (let sum of expenses) {
    total = total + sum.amount;
  }
  document.getElementById("totalAmount").innerText = "₹" + total;
  form.reset();
});