// Simple mapping of skills/interests to careers
const careerMap = [
    {career: "Data Scientist", skills: ["python","sql"], interests: ["ai","ds"]},
    {career: "AI Engineer", skills: ["python"], interests: ["ai"]},
    {career: "Web Developer", skills: ["javascript","html","css"], interests: ["web"]},
    {career: "Java Developer", skills: ["java"], interests: ["web"]},
    {career: "Database Admin", skills: ["sql"], interests: []}
];

document.getElementById("recommendBtn").addEventListener("click", () => {
    const skills = [];
    if(document.getElementById("python").checked) skills.push("python");
    if(document.getElementById("java").checked) skills.push("java");
    if(document.getElementById("c++").checked) skills.push("c++");
    if(document.getElementById("sql").checked) skills.push("sql");

    const interests = [];
    if(document.getElementById("ai").checked) interests.push("ai");
    if(document.getElementById("web").checked) interests.push("web");
    if(document.getElementById("ds").checked) interests.push("ds");

    const results = careerMap.filter(job => 
        job.skills.some(skill => skills.includes(skill)) || 
        job.interests.some(interest => interests.includes(interest))
    ).map(job => job.career);

    const resultsList = document.getElementById("results");
    resultsList.innerHTML = "";

    if(results.length === 0) {
        resultsList.innerHTML = "<li>No suitable careers found</li>";
    } else {
        results.forEach((rec, i) => {
            const li = document.createElement("li");
            li.textContent = `${i + 1}. ${rec}`;
            resultsList.appendChild(li);
        });
    }
});