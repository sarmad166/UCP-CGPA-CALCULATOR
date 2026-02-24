function createForm() {
    let count = document.getElementById("subjectCount").value;
    let formDiv = document.getElementById("subjectForm");
    formDiv.innerHTML = "";

    if (count > 8) {
        alert("Maximum 8 subjects allowed!");
        return;
    }

    for (let i = 0; i < count; i++) {
        formDiv.innerHTML += `
            <h4>Subject ${i + 1}</h4>
            
            Credit Hours:
            <input type="number" id="ch${i}" min="1" max="4" required>

            Grade:
            <select id="grade${i}">
                <option value="4.0">A</option>
                <option value="3.7">A-</option>
                <option value="3.3">B+</option>
                <option value="3.0">B</option>
                <option value="2.7">B-</option>
                <option value="2.3">C+</option>
                <option value="2.0">C</option>
                <option value="1.7">C-</option>
                <option value="1.3">D+</option>
                <option value="1.0">D</option>
                <option value="0.0">F</option>
            </select>
            <br><br>
        `;
    }

    formDiv.innerHTML += `<button onclick="calculateCGPA(${count})">Calculate CGPA</button>`;
}

function calculateCGPA(count) {
    let totalPoints = 0;
    let totalCH = 0;

    for (let i = 0; i < count; i++) {
        let ch = parseFloat(document.getElementById(`ch${i}`).value);
        let grade = parseFloat(document.getElementById(`grade${i}`).value);

        totalPoints += grade * ch;
        totalCH += ch;
    }

    let cgpa = totalPoints / totalCH;

    document.getElementById("result").innerHTML =
        "Your CGPA is: " + cgpa.toFixed(2);
}