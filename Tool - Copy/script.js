const h1 = document.getElementById("numm");
const btn = document.getElementById("submit");

btn.addEventListener("click", () => {
    const num = Math.floor(Math.random() * (100 - 1 + 1)) + 1;
    h1.textContent = `Generated: ${num}`;
});