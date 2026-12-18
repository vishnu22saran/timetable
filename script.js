// Edit a subject by clicking its timetable cell.
document.querySelectorAll("#timetable td").forEach(cell => {
    cell.addEventListener("click", function () {
        if (this.classList.contains("break") ||
            this.classList.contains("lunch")) {
            return;
        }

        const subject = prompt("Enter subject name:", this.innerText);
        if (subject !== null && subject.trim() !== "") {
            this.innerText = subject.trim();
        }
    });
});

// Add or replace a subject for a selected day and period.
function addSubject() {
    const day = prompt("Enter day (Monday to Saturday):");
    if (!day) return;

    const subject = prompt("Enter subject name:");
    if (!subject || !subject.trim()) return;

    const period = Number(prompt("Enter period number (1-8):"));
    if (!Number.isInteger(period) || period < 1 || period > 8) {
        alert("Please enter a period number from 1 to 8.");
        return;
    }

    const rows = document.querySelectorAll("#timetable tbody tr");
    const row = Array.from(rows).find(
        item => item.cells[0].innerText.toLowerCase() === day.trim().toLowerCase()
    );

    if (!row) {
        alert("Invalid day. Please enter Monday to Saturday.");
        return;
    }

    const cell = row.cells[period];
    if (cell.classList.contains("break") || cell.classList.contains("lunch")) {
        alert("That column is reserved for a break.");
        return;
    }

    cell.innerText = subject.trim();
}
