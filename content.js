console.log("ClueCode AI is running on LeetCode");

function waitForProblem() {
    const interval = setInterval(() => {
        const title = document.querySelector('.text-title-large');

        if (title) {
            clearInterval(interval);
            console.log("Problem found!");
        }
    }, 1000);
}


function getProblem() {
    const description =
        document.querySelector('[data-track-load="description_content"]')?.innerText || "";

    const title =
        document.querySelector('.text-title-large a')?.innerText || "";

    return { title, description };
}


function handleButtonClick() {
    const problem = getProblem();
    showPanel(problem);
}


const button = document.createElement("button");
button.innerText = "𖠌 Clue";

Object.assign(button.style, {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    zIndex: "9999",
    padding: "10px 15px",
    background:"#FFB6C1",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px"
});

button.onclick = handleButtonClick;

document.body.appendChild(button);


function showPanel(problem) {

    const existing = document.querySelector("#cluecode-panel");
    if (existing) existing.remove();

    const panel = document.createElement("div");
    panel.id = "cluecode-panel";

    Object.assign(panel.style, {
        position: "fixed",
        bottom: "70px",
        right: "20px",
        width: "300px",
        height: "500px",
        background: "#1e1e1e",
        color: "white",
        padding: "10px",
        zIndex: "9999",
        borderRadius: "8px"
    });

    panel.innerHTML = `
        <h3>${problem.title}</h3>
        <p>${problem.description}</p>
        <p style="color:#aaa;">Hint coming soon...</p>
    `;




  
    
    document.body.appendChild(panel);
}