const tbody = document.getElementById('transactionsBody');

// Load and render transactions
async function loadTransactions() {
  try {
    const response = await fetch("http://localhost:3090/api/transactions");
    if (!response.ok) throw new Error('Failed to fetch transactions');
    const transactionsData = await response.json();
    render(transactionsData);
  } catch (error) {
    console.error('Error loading transactions:', error);
    alert('Failed to load transactions. Please try again.');
  }
}

// Initialize the page
loadTransactions();


// Handle delete transaction
async function handleDelete(id) {
  if (!confirm('Are you sure you want to delete this transaction?')) return;
  
  try {
    const response = await fetch(`http://localhost:3090/api/transactions/${id}`, {
      method: 'DELETE'
    });
    
    if (response.ok) {
      loadTransactions(); // Reload the list after deletion
    } else {
      throw new Error('Failed to delete transaction');
    }
  } catch (error) {
    console.error('Error deleting transaction:', error);
    alert('Failed to delete transaction. Please try again.');
  }
}

function render(transactionsData) {
  tbody.innerHTML = '';
  if (!transactionsData.length) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" class="p-8 text-center">
          <div class="flex flex-col items-center justify-center gap-3">
            <div class="w-16 h-16 bg-violet-50 rounded-full flex items-center justify-center">
              <i data-feather="inbox" class="w-8 h-8 text-violet-500"></i>
            </div>
            <p class="text-gray-500 text-lg">No transactions found</p>
          </div>
        </td>
      </tr>`;
    feather.replace();
    return;
  }

  transactionsData.forEach(transaction => {
    const row = document.createElement('tr');
    row.className = 'hover:bg-violet-50/50 transition-colors';
    
    row.innerHTML = `
      <td class="p-4">
        <div class="font-medium">${transaction.date}</div>
      </td>
      <td class="p-4">
        <div class="font-medium">${transaction.description}</div>
      </td>
      <td class="p-4">
        <span class="inline-flex items-center px-2.5 py-1 rounded-full text-sm font-medium bg-violet-100 text-violet-800">
          ${transaction.category}
        </span>
      </td>
      <td class="p-4">
        <span class="inline-flex items-center px-2.5 py-1 rounded-full text-sm font-medium
          ${transaction.transactionType === 'income' ? 
            'bg-green-100 text-green-800' : 
            'bg-red-100 text-red-800'}">
          ${transaction.transactionType}
        </span>
      </td>
      <td class="p-4">
        <div class="font-semibold ${transaction.transactionType === 'income' ? 
          'text-green-600' : 'text-red-600'}">
          ${transaction.transactionType === 'income' ? '+' : '-'}₹${Math.abs(transaction.amount).toFixed(2)}
        </div>
      </td>
      <td class="p-4">
        <div class="flex items-center gap-2">
          <button onclick="window.location.href='/edit-transaction/${transaction._id}'" 
            class="group p-2 hover:bg-violet-100 rounded-lg transition-colors" title="Edit">
            <i data-feather="edit-2" class="w-4 h-4 text-violet-600 group-hover:text-violet-700"></i>
          </button>
          <button onclick="handleDelete('${transaction._id}')"
            class="group p-2 hover:bg-red-100 rounded-lg transition-colors" title="Delete">
            <i data-feather="trash-2" class="w-4 h-4 text-red-600 group-hover:text-red-700"></i>
          </button>
        </div>
      </td>
    `;
    tbody.appendChild(row);
  });
  
  // Re-initialize feather icons after adding new content
  feather.replace();
}
window.handleDelete = handleDelete;