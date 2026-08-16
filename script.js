async function createPlan() {
    const subject = document.getElementById("subject").value;
    const hours = document.getElementById("hours").value;
    const result = document.getElementById("result");

    if (!subject || !hours) {
        result.innerHTML = "⚠️ Please enter the subject and study hours.";
        return;
    }

    result.innerHTML = "🤖 AI is creating your study plan...";

    const prompt = `
Create a practical study plan for a student.

Subject: ${subject}
Available study time: ${hours} hours per day.

Give:
1. Topics to study
2. Time allocation
3. Practice activities
4. A short revision session

Keep the plan simple and easy to follow.
`;

    try {
        const response = await fetch("http://127.0.0.1:5000/generate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                prompt: prompt
            })
        });

        const data = await response.json();

        result.innerHTML = `
            <h3>🤖 Your AI Study Plan</h3>
            <pre>${data.response}</pre>
        `;

    } catch (error) {
        result.innerHTML =
            "❌ Could not connect to the AI backend. Please make sure Flask and Ollama are running.";
        console.error(error);
    }
}