const form = document.getElementById("addTransactionForm");
const submitbtn = form.querySelector("button[type='submit']");
const title = document.querySelector(".title");

//detect if edit mode
const pathParts = window.location.pathname.split("/");
const isEdit = pathParts[1] === "edit-transaction";
const transactionId = isEdit ? pathParts[2] : null;

  // Fetch and prefill existing data
if(isEdit) {
  submitbtn.textContent = "Update";
  title.textContent = "Update Transaction";
  fetch(`/api/transactions/${transactionId}`)
    .then(res => res.json())
    .then(data => {
      document.getElementById("transDate").value = data.date;
      document.getElementById("transDesc").value = data.description;
      document.getElementById("transCategory").value = data.category;
      document.getElementById("transType").value = data.transactionType;
      document.getElementById("transAmount").value = data.amount;
    })
    .catch(err => console.error("Error fetching transaction:", err));
}

// Handle form submission
form.addEventListener("submit", async function (e) {
  e.preventDefault();
  const formData = {
      date: document.getElementById("transDate").value,
      description: document.getElementById("transDesc").value,
      category: document.getElementById("transCategory").value,
      transactionType: document.getElementById("transType").value,
      amount: Number(document.getElementById("transAmount").value)
  };

  const url = isEdit
    ? `/api/transactions/${transactionId}`
    : `/api/transactions`;

  const method = isEdit ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        alert(isEdit ? "Transaction updated successfully!" : "Transaction added successfully!");
        window.location.href = "/transactions";
      } else {
        alert("Error saving transaction");
      }
    } catch (err) {
      console.error("Fetch error:", err);
    }
});  
