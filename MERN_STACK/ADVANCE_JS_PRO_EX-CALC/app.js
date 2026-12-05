//Retrieve expense from local storage

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let filterCategory = "All";
let editIndex = -1;


// Add or Update Expense

function addExpense() {

const description = document.getElementById("description").value.trim();
const amount = Number(document.getElementById("amount").value);
const category = document.getElementById("category").value;
const targetDate = document.getElementById("target-date").value;

// Validate input fields

if (!description || !Number.isFinite(amount) || amount <= 0 || !category || !targetDate) {
    alert("Please enter all expenses details correctly.");
    return;
    
}

if (editIndex === -1) {

    // Add new expense

    expenses.push({ description, amount, category, targetDate });

} else {

    // Update existing expense

    expenses[editIndex] = { description, amount, category, targetDate };

    editIndex = -1;

}

   localStorage.setItem("expenses", JSON.stringify(expenses));

    clearInputFields();
    updateUI();
}


  // Clear input fields

  function clearInputFields() {

    document.getElementById("description").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("category").value = "";
    document.getElementById("target-date").value = "";

    document.getElementById("add-button").textContent = "Add Expense";

}

  //claculate total expenses

    function calculateTotalExpenses() {

        const total = expenses.reduce(function (sum, item) {
            return sum + item.amount;

            
        }, 0);

        document.getElementById("total-expenses").innerText = total.toFixed(2);
        document.getElementById("transaction-count").innerText = expenses.length;
        
        return total;

    }


    //Update Expense History UI

    function updateUI() {

        const expenseListContainer = document.getElementById("expense-list");
        expenseListContainer.innerHTML = "";

        const filteredExpenses = filterCategory === "All" ? expenses : expenses.filter(function (item) {
            return item.category === filterCategory;

        });

        filteredExpenses.forEach(function(item){
            const index = expenses.indexOf(item);
            const itemElement = document.createElement("li");

            itemElement.className ="p-4 border border-gray-200 rounded-lg flex justify-between items-center gap-3";

            itemElement.innerHTML =
            "<div>" +
            "<p class='font-semibold expense-description '></p>"+
            "<p class='text-sm text-gray-500 expense-details'></p>"+

            '</div>' +

            "<div class= 'flex items-center gap-2'>" +
             "<p class= 'font-semibold text-red-500'>QAR"+
              item.amount.toFixed(2) + "</p>" +

              "<button onclick='editExpense(" + index + ")' class='px-3 py-1 bg-yellow-500 text-white rounded'>Edit</button>" +

              "<button onclick='deleteExpense(" + index + ")' class='px-3 py-1 bg-red-500 text-white rounded'>Delete</button>" +
  
              "</div>";
  
          // Display user input safely
  
          itemElement.querySelector(".expense-description").textContent = item.description;
  
          itemElement.querySelector(".expense-details").textContent =
              item.category + " - " +
              item.targetDate.split("-").reverse().join("/");
  
          expenseListContainer.appendChild(itemElement);
  
      });
  
      // Empty Expense History

if (filteredExpenses.length === 0) {

    expenseListContainer.innerHTML =
        "<li class='text-center text-gray-500 p-4'>No expenses found.</li>";

}

calculateTotalExpenses();
updateBreakdown();
  }
  
  
  // Expense Breakdown
  
  function updateBreakdown() {
  
      const breakdownContainer = document.getElementById("expense-breakdown");
  
      breakdownContainer.innerHTML = "";
  
      const categories = [
          "Food",
          "Travel",
          "Shopping",
          "Bills",
          "Entertainment",
          "Others"
      ];
  
      const total = expenses.reduce(function(sum, item) {
  
          return sum + item.amount;
  
      }, 0);
  
      categories.forEach(function(category) {
  
          const categoryExpenses = expenses.filter(function(item) {
  
              return item.category === category;
  
          });
  
          const categoryTotal = categoryExpenses.reduce(function(sum, item) {
  
              return sum + item.amount;
  
          }, 0);
  
          const percentage = (categoryTotal / total) * 100 || 0;
  
          const categoryElement = document.createElement("div");
  
          categoryElement.className = "mb-4";
  
          categoryElement.innerHTML =
  
              "<div class='flex justify-between items-center mb-2'>" +
  
              "<p class='text-gray-700'>" +
              category +
              "</p>" +
  
              "<p class='font-semibold text-red-500'>QAR " +
              categoryTotal.toFixed(2) +
              "</p>" +
  
              "</div>" +
  
              "<div class='w-full bg-gray-200 rounded-full h-2'>" +
  
              "<div class='bg-indigo-600 h-2 rounded-full transition-all duration-300' style='width:" +
              percentage +
              "%'></div>" +
  
              "</div>";
  
          breakdownContainer.appendChild(categoryElement);
  
      });
  }
  
  
  // Edit Expense
  
  function editExpense(index) {
  
      const item = expenses[index];
  
      document.getElementById("description").value = item.description;
  
      document.getElementById("amount").value = item.amount;
  
      document.getElementById("category").value = item.category;
  
      document.getElementById("target-date").value = item.targetDate;
  
      editIndex = index;
  
      document.getElementById("add-button").innerText = "Update Expense";
  }
  
  
  // Delete Expense
  
  function deleteExpense(index) {
  
      if (!confirm("Are you sure you want to delete this expense?")) {
  
          return;
      }
  
      expenses.splice(index, 1);
  
      if (editIndex === index) {
  
          editIndex = -1;
          clearInputFields();
  
      } else if (editIndex > index) {
  
          editIndex--;
      }
  
      localStorage.setItem("expenses", JSON.stringify(expenses));
  
      updateUI();
  }
  
  
  // Filter Expenses
  
  function filterExpenses(category) {
  
      filterCategory = category;
  
      updateUI();
  }
  
  
  // Load saved expenses when page opens
  
  updateUI();
