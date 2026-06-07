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
    background: "#1e1e1e",
    color: "white",
    padding: "16px",
    zIndex: "9999",
    borderRadius: "8px",
    fontFamily: "sans-serif",
    fontSize: "13px"
  });

  panel.innerHTML = `
    <h3 style="margin:0 0 10px">💡 ClueCode AI</h3>
    <div id="cw-hint" style="color:#aaa; min-height:50px; line-height:1.6">Press "Get Hint" to start.</div>
    <div id="cw-level" style="font-size:11px; color:#555; margin:8px 0">Hint 1 / 5</div>
    <button id="cw-btn" style="width:100%; padding:8px; background:#4f46e5; color:white; border:none; border-radius:6px; cursor:pointer;">Get Hint</button>
  `;

  document.body.appendChild(panel);
  document.getElementById("cw-btn").addEventListener("click", getHint);
}

let hintLevel = 0;

async function getHint() {
  const problem = getProblem();
  const hintEl = document.getElementById("cw-hint");
  const levelEl = document.getElementById("cw-level");
  const btn = document.getElementById("cw-btn");

  if (hintLevel >= 5) {
    hintEl.innerText = "No more hints!";
    btn.disabled = true;
    return;
  }

  hintEl.innerText = "Thinking...";
  btn.disabled = true;

  try {
    const res = await fetch("http://localhost:3000/hint", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        problem: `${problem.title}\n\n${problem.description}`,
        userCode: "",
        hintLevel
      })
    });

    hintEl.innerText = "";
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      hintEl.innerText += decoder.decode(value);
    }

    hintLevel++;
    levelEl.innerText = `Hint ${Math.min(hintLevel + 1, 5)} / 5`;
    if (hintLevel < 5) btn.disabled = false;
    else btn.innerText = "No more hints";

  } catch {
    hintEl.innerText = "⚠️ Backend not running. Run: npm run dev";
    btn.disabled = false;
  }
}

  
    
    document.body.appendChild(panel);
