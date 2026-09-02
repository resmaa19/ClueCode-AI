console.log("ClueCode AI is running on LeetCode");

let hintLevel = 0;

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

const img = document.createElement("img");
img.src = chrome.runtime.getURL("assets/bufferingg.png");
img.style.width = "20px";
img.style.height = "20px";
img.style.display = "block";

button.appendChild(img);

Object.assign(button.style, {
  position: "fixed",
  bottom: "20px",
  right: "20px",
  zIndex: "9999",
  padding: "8px",
  background: "#FFB6C1",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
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
    fontSize: "13px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
  });

  panel.innerHTML = `
    <h3 style="margin:0 0 10px">💡 ClueCode AI</h3>
    <div id="cw-hint" style="color:#aaa; min-height:50px; line-height:1.6">
      Press "Get Hint" to start.
    </div>
    <div id="cw-level" style="font-size:11px; color:#bbb; margin:8px 0">
      Hint ${hintLevel + 1} / 5
    </div>
    <button id="cw-btn" style="width:100%; padding:8px; background:#4f46e5; color:white; border:none; border-radius:6px; cursor:pointer;">
      Get Hint
    </button>
  `;

  document.body.appendChild(panel);
  document.getElementById("cw-btn").addEventListener("click", getHint);
}

async function getHint() {
  const problem = getProblem();
  const hintEl = document.getElementById("cw-hint");
  const levelEl = document.getElementById("cw-level");
  const btn = document.getElementById("cw-btn");

  if (!hintEl || !levelEl || !btn) return;

  if (hintLevel >= 5) {
    hintEl.innerText = "No more hints!";
    btn.disabled = true;
    btn.innerText = "No more hints";
    return;
  }

  if (!problem.title && !problem.description) {
    hintEl.innerText = "Could not detect the problem on the page.";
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
        hintLevel,
      }),
    });

    const contentType = res.headers.get("content-type") || "";

    if (!res.ok) {
      if (contentType.includes("application/json")) {
        const data = await res.json();
        throw new Error(data.error || "Request failed");
      }
      throw new Error(`Request failed with status ${res.status}`);
    }

    if (contentType.includes("application/json")) {
      const data = await res.json();
      hintEl.innerText = data.error || "Unknown error";
      btn.disabled = false;
      return;
    }

    const text = await res.text();
    hintEl.innerText = text || "No hint generated.";

    hintLevel++;
    levelEl.innerText = `Hint ${Math.min(hintLevel + 1, 5)} / 5`;

    if (hintLevel < 5) {
      btn.disabled = false;
    } else {
      btn.innerText = "No more hints";
      btn.disabled = true;
    }
  } catch (err) {
    hintEl.innerText = err.message || "Backend not running. Run: npm run dev";
    btn.disabled = false;
  }

}