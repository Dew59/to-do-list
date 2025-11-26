let paradiv = document.getElementById("paradiv");
let input = document.getElementById("inpt");
let button = document.getElementById("button"); 

button.addEventListener("click", () => {
    let userInsert = input.value
    let p = document.createElement("p");
    let img = document.createElement("img");
    let imageSrc = img.setAttribute("src", "image/cancel icon3.jpg");
    p.innerText = userInsert;
    paradiv.appendChild(p)
    p.appendChild(img);
    input.value = "";

    p.addEventListener("click", () => {
    p.style.textDecoration = "line-through";
    p.style.color = "red"
})

img.addEventListener("click", () => {
    p.innerHTML = "";
    img.src = "";
})
console.log(input2);
});



