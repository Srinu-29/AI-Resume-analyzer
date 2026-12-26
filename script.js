const WEBHOOK_URL = "https://srinivas2105.app.n8n.cloud/webhook/823cec2b-77ac-49ba-a59d-2f31d0411db1";

async function analyzeResume() {
    const resume = document.getElementById("resume").value.trim();
    const jobDescription = document
        .getElementById("jobDescription")
        .value.trim();

    const button = document.getElementById("analyzeBtn");
    const status = document.getElementById("status");
    const results = document.getElementById("results");

    if (!resume || !jobDescription) {
        status.textContent = "Please enter both fields.";
        return;
    }

    button.disabled = true;
    button.textContent = "Analyzing...";
    status.textContent = "AI is analyzing your resume...";
    results.hidden = true;

    try {
        const response = await fetch(WEBHOOK_URL, {
    method: "POST",
    body: new URLSearchParams({
        resume: resume,
        jobDescription: jobDescription
    })
});

        if (!response.ok) {
            throw new Error(`Request failed: ${response.status}`);
        }

        const data = await response.json();

        if (!data.success) {
            throw new Error(data.message || "Analysis failed.");
        }

        document.getElementById("score").textContent =
            `${data.matchScore}%`;

        displayList("matchingSkills", data.matchingSkills);
        displayList("missingSkills", data.missingSkills);
        displayList("strengths", data.strengths);
        displayList("improvements", data.improvements);

        document.getElementById("summary").textContent =
            data.summary;

        results.hidden = false;
        status.textContent = "Analysis completed successfully.";

    } catch (error) {
        console.error("Resume analysis error:", error);
        status.textContent =
            "Unable to analyze the resume. Check your webhook URL and try again.";

    } finally {
        button.disabled = false;
        button.textContent = "Analyze Resume";
    }
}

function displayList(elementId, items) {
    const list = document.getElementById(elementId);
    list.replaceChildren();

    items.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
    });
}