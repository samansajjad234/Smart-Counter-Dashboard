// ===============================
// Smart Counter using Closures
// ===============================

function createCounter() {

    let count = 0;
    let operations = 0;

    return {

        increment() {
            count++;
            operations++;
            return count;
        },

        decrement() {
            count--;
            operations++;
            return count;
        },

        incrementFive() {
            count += 5;
            operations++;
            return count;
        },

        decrementFive() {
            count -= 5;
            operations++;
            return count;
        },

        reset() {
            count = 0;
            operations++;
            return count;
        },

        getCount() {
            return count;
        },

        getOperations() {
            return operations;
        }

    };

}

// Create Counter Object
const counter = createCounter();

// ===============================
// Update Dashboard
// ===============================

function updateDashboard() {

    document.getElementById("count").innerHTML =
        counter.getCount();

    document.getElementById("operations").innerHTML =
        counter.getOperations();

}

// ===============================
// History
// ===============================

function addHistory(message) {

    const list =
        document.getElementById("historyList");

    const li =
        document.createElement("li");

    li.innerHTML =
        message;

    list.prepend(li);

}

// ===============================
// Button Functions
// ===============================

function increase() {

    counter.increment();

    updateDashboard();

    addHistory("➕ Increased by 1");

}

function decrease() {

    counter.decrement();

    updateDashboard();

    addHistory("➖ Decreased by 1");

}

function increaseFive() {

    counter.incrementFive();

    updateDashboard();

    addHistory("🚀 Increased by 5");

}

function decreaseFive() {

    counter.decrementFive();

    updateDashboard();

    addHistory("📉 Decreased by 5");

}

function resetCounter() {

    counter.reset();

    updateDashboard();

    addHistory("🔄 Counter Reset");

}

// ===============================
// Live Date & Time
// ===============================

function updateTime() {

    const now =
        new Date();

    document.getElementById("time").innerHTML =
        now.toLocaleString();

}

setInterval(updateTime,1000);

updateTime();

updateDashboard();

addHistory("✅ Dashboard Started");