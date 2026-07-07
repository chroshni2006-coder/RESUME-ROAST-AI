const button = document.getElementById("analyzeBtn");
const loading = document.getElementById("loading");
const result = document.getElementById("result");

const fileInput = document.getElementById("resume");
const fileName = document.getElementById("fileName");

// Show selected filename
fileInput.addEventListener("change", () => {

    if (fileInput.files.length > 0) {

        fileName.innerHTML = "📄 " + fileInput.files[0].name;

    } else {

        fileName.innerHTML = "No file selected";

    }

});

button.addEventListener("click", async () => {

    const role = document.getElementById("role").value;

    if (fileInput.files.length === 0) {
        alert("Please select a resume.");
        return;
    }

    const formData = new FormData();

    formData.append("file", fileInput.files[0]);
    formData.append("job_role", role);

    loading.style.display = "block";

    result.innerHTML = "";

    button.disabled = true;

    button.innerHTML = "⏳ Analyzing...";

    try {

        const response = await fetch(
            "http://127.0.0.1:8000/upload",
            {
                method: "POST",
                body: formData
            }
        );

        if (!response.ok) {
            throw new Error("Server Error");
        }

        const data = await response.json();

        result.innerHTML = `
            <h2>🤖 AI Resume Analysis</h2>
            <pre>${data.analysis}</pre>
        `;

    }
    catch (error) {

        result.innerHTML = `
            <h2>❌ Error</h2>
            <p>Unable to analyze the resume.</p>
            <p>Please try again.</p>
        `;

        console.error(error);

    }
    finally {

        loading.style.display = "none";

        button.disabled = false;

        button.innerHTML = `
            <i class="fa-solid fa-wand-magic-sparkles"></i>
            Analyze Resume
        `;

    }

});