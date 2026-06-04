async function analyze() {
    const resume = document.getElementById("resume").value;
    const job = document.getElementById("job").value;

    const response = await fetch("http://localhost:3000/analyze", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ resume, job })
    });

    const data = await response.json();

    document.getElementById("output").innerHTML = `
        <h2>Match Score: ${data.score}%</h2>
        <h3>Matched Keywords</h3>
        <p>${data.matched.join(", ")}</p>
        <h3>Missing Keywords</h3>
        <p>${data.missing.join(", ")}</p>
    `;
}