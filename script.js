document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;
    const toggle = document.getElementById("themeToggle");

    // ========== DARK MODE ==========
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        body.classList.add("dark-mode");
        if (toggle) toggle.checked = true;
    }

    if (toggle) {
        toggle.addEventListener("change", () => {
            if (toggle.checked) {
                body.classList.add("dark-mode");
                localStorage.setItem("theme", "dark");
            } else {
                body.classList.remove("dark-mode");
                localStorage.setItem("theme", "light");
            }
        });
    }

    // ========== FEATURE MESSAGE ON SCREEN ==========
    const msg = document.getElementById("featureMessage");
    if (!msg) return; // this page doesn't use the message box

    // helper to set message
    function showInProgress() {
        msg.textContent = "This feature is still in progress";
    }

    // Account Aggregation page
    const aggregateBtn = document.getElementById("aggregateBtn");
    if (aggregateBtn) {
        aggregateBtn.addEventListener("click", showInProgress);
    }

    // Expense Tracking page
    const expenseBtn = document.getElementById("expenseBtn");
    if (expenseBtn) {
        expenseBtn.addEventListener("click", showInProgress);
    }

    // Savings page
    const saveBtn = document.getElementById("saveBtn");
    if (saveBtn) {
        saveBtn.addEventListener("click", showInProgress);
    }

    // Check Balance page
    const balanceBtn = document.getElementById("balanceBtn");
    if (balanceBtn) {
        balanceBtn.addEventListener("click", showInProgress);
    }
});