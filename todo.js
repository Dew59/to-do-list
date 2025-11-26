let paradiv = document.getElementById("paradiv");
let input = document.getElementById("inpt");
let p = document.getElementById("mypara")
let button = document.getElementById("button");
let img = document.createElement("img");
// let imageSrc = img.setAttribute("src", "image/cancel icon3.jpg")
paradiv.appendChild(img);

button.addEventListener("click", () => {
    const userInput = input.value;
    p.innerText = `${userInput}`;
    img.src = "image/cancel icon3.jpg";
    input.value = "";
});

p.addEventListener("click", () => {
    p.style.textDecoration = "line-through"
    p.style.color = "red"
})
img.addEventListener("click", () => {
    p.innerHTML = "";
    img.src = "";
})
console.log(paradiv);

