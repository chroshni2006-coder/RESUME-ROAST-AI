const button = document.getElementById("analyzeBtn");

button.addEventListener("click", async () => {

    const fileInput = document.getElementById("resume");
    const role = document.getElementById("role").value;

    if (fileInput.files.length === 0) {
        alert("Please select a resume.");
        return;
    }

    const formData = new FormData();

    formData.append("file", fileInput.files[0]);
    formData.append("job_role", role);

    document.getElementById("result").innerHTML = "<h2>Analyzing Resume...</h2>";

    const response = await fetch(
        "http://127.0.0.1:8000/upload",
        {
            method: "POST",
            body: formData
        }
    );

    const data = await response.json();

    document.getElementById("result").innerHTML = `
        <h2>AI Resume Analysis</h2>
        <pre>${data.analysis}</pre>
    `;
});