console.log("ClueCode AI is running on leetcode");

function waitForProblem(){
    const interval = setInterval(() => {
        const title = document.querySelector("...");

        if(title){
            clearInterval(interval);
            console.log("Problem found!")
        }
    }, 1000);
}

const button = document.createElement("button");
button.innerText = "💡 ClueCode";
Object.assign(button.style, {
  position: "fixed", bottom: "20px", right: "20px",
  zIndex: "9999", padding: "10px 15px", background: "#4f46e5",
  color: "white", border: "none", borderRadius: "8px",
  cursor: "pointer", fontSize: "14px"
});
button.onclick = togglePanel; 
document.body.appendChild(button);

function getProblem(){
    const description = document.querySelector("...");
    const title = document.querySelector("...");

    return{description, title}
}
console.log(getProblem);