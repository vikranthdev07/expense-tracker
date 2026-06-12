let balance = 0;

function addTransaction() {
    let desc = document.getElementById("desc").value;
    let amount = Number(document.getElementById("amount").value);

    if (desc === "" || amount === 0) {
        alert("Please enter valid details");
        return;
    }

    balance = balance + amount;

    document.getElementById("balance").textContent = balance;

    let li = document.createElement("li");
    li.innerText = desc + ": ₹" + amount;

    document.getElementById("transactions").appendChild(li);

    document.getElementById("desc").value = "";
    document.getElementById("amount").value = "";
}