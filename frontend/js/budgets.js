let editingBudgetId = null; // store which budget we are editing
function handleBudgetForm() {
  document.getElementById("budgetForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const formData = {
      budgetCategory: document.getElementById("budgetCategory").value,
      budgetAmount: Number(document.getElementById("budgetAmount").value)
    };

  try {
    let url = "http://localhost:3090/api/budgets";
    let method = "POST";

    // if editing, switch to PUT
      if (editingBudgetId) {
        url = `http://localhost:3090/api/budgets/${editingBudgetId}`;
        method = "PUT";
      }
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    if (res.ok) {
      alert(editingBudgetId ? "Budget updated!" : "Budget added!");
      editingBudgetId = null; // reset
      document.getElementById("budgetForm").reset();
 //clear form
      loadBudgets(); // Refresh the list after adding
    } else {
      const errData = await res.json();
      alert("Error" + (errData.error || "Unknown error"));
    }
  } catch (err) {
    console.error("Fetch error:", err);
  }
  })
}
;

//Edit Budget
window.handleEdit = async function handleEdit(id) {
  try {
    const response = await fetch(`http://localhost:3090/api/budgets/${id}`);
    if (!response.ok) throw new Error('Failed to fetch Budgets');
    const data = await response.json();
    //prefills form data
    document.getElementById("budgetCategory").value = data.budgetCategory;
    document.getElementById("budgetAmount").value = data.budgetAmount;

    editingBudgetId = id;
    document.getElementById("budgetSubmitBtn").querySelector(".button-title").innerHTML = "Update Budget";

    } catch(err) {
    console.error("Error Editing Budget", err);
  }
}

 // Handle delete transaction
window.handleDelete = async function handleDelete(id) {
  if (!confirm('Are you sure you want to delete this budget?')) return;
  
  try {
    const response = await fetch(`http://localhost:3090/api/budgets/${id}`, {
      method: 'DELETE'
    });
    
    if (response.ok) {
      loadBudgets(); // Reload the list after deletion
    } else {
      throw new Error('Failed to delete budget');
    }
  } catch (error) {
    console.error('Error deleting budget:', error);
    alert('Failed to delete budget. Please try again.');
  }
 
} 

//Load Budget
async function loadBudgets() {
  try {
    const res = await fetch("http://localhost:3090/api/budgets");
    const budgets = await res.json();
    renderBudgets(budgets);
    
  } catch (err) {
    console.error("Error loading budgets:", err);
  }
}

//Render Budget
function renderBudgets(budgets) {
  const listContainer = document.getElementById("budgetsList");
    listContainer.innerHTML = "";

    if (!budgets.length) {
      listContainer.innerHTML = `
        <div class="text-center py-8">
          <div class="mx-auto w-16 h-16 bg-violet-50 rounded-full flex items-center justify-center mb-4">
            <i data-feather="pie-chart" class="w-8 h-8 text-violet-500"></i>
          </div>
          <h3 class="text-lg font-medium text-gray-900 mb-1">No budgets set</h3>
          <p class="text-gray-500">Create your first budget to start tracking expenses</p>
        </div>`;
      feather.replace();
      return;
    }

        budgets.forEach(budget => {
      const div = document.createElement("div");
      div.className = "group relative bg-white shadow-sm hover:shadow-md rounded-xl p-6 transition-all duration-300";

      // Calculate progress percentage based on spent amount (you'll need to implement this)
      const spentAmount = 0; // TODO: Implement actual spent calculation
      const progressPercent = Math.min((spentAmount / budget.budgetAmount) * 100, 100);
      const isOverBudget = spentAmount > budget.budgetAmount;

      div.innerHTML = `
        <div class="flex items-start justify-between mb-4">
          <div>
            <h3 class="text-lg font-semibold text-gray-800">${budget.budgetCategory}</h3>
            <p class="text-sm text-gray-500 mt-1">Monthly Budget</p>
          </div>
          <div class="flex flex-col items-end">
            <span class="text-2xl font-bold text-violet-600">₹${budget.budgetAmount.toFixed(2)}</span>
            <span class="text-sm text-gray-500 mt-1">
              Spent: ₹${spentAmount.toFixed(2)}
            </span>
          </div>
        </div>

        <!-- Progress Bar -->
        <div class="relative w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-4">
          <div class="absolute top-0 left-0 h-full transition-all duration-500
            ${isOverBudget ? 'bg-red-500' : 'bg-violet-500'}"
            style="width: ${progressPercent}%">
          </div>
        </div>

        <!-- Status -->
        <div class="flex items-center justify-between">
          <span class="inline-flex items-center px-2.5 py-1 rounded-full text-sm font-medium
            ${isOverBudget ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}">
            ${isOverBudget ? 'Over Budget' : 'Within Budget'}
          </span>
          
          <!-- Actions -->
          <div class="flex items-center gap-2">
            <button onclick="handleEdit('${budget._id}')" class="editBtn group p-2 hover:bg-violet-100 rounded-lg transition-colors" title="Edit Budget">
              <i data-feather="edit-2" class="w-4 h-4 text-violet-600 group-hover:text-violet-700"></i>
            </button>
            <button onclick="handleDelete('${budget._id}')" class="deleteBtn group p-2 hover:bg-violet-100 rounded-lg transition-colors" title="Delete Budget">
              <i data-feather="trash-2" class="w-4 h-4 text-red-600 group-hover:text-red-700"></i>
            </button>
          </div>
        </div>
      `;

      listContainer.appendChild(div);
    });
    // Initialize Feather icons after adding all budgets
    feather.replace();
}

loadBudgets();
handleBudgetForm();
 

