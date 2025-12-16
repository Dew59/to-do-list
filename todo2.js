let paradiv = document.getElementById("paradiv");
let input = document.getElementById("inpt");
let button = document.getElementById("button");

button.addEventListener("click", () => {
    if (!input.value.trim()) return alert("Input cannot be empty");
    let userInsert = input.value;
    let p = document.createElement("p");
    let span = document.createElement("span");
    span.innerHTML = "❌";
    span.classList.add("active");
    p.innerText = userInsert;
    p.appendChild(span);
    paradiv.appendChild(p);
    input.value = "";


    p.addEventListener("click", () => {
        if (p.style.textDecoration === "line-through") {
            p.style.textDecoration = "none";
            p.style.color = "aliceblue"
        } else {
            p.style.textDecoration = "line-through";
            p.style.color = "red";
        }
    });

    span.addEventListener("click", () => {
        p.innerHTML = "";
        span.innerHTML = "";
    })
});


