console.log("Fashion Hub Loaded");

const buttons =
document.querySelectorAll("button");

buttons.forEach(button => {

button.addEventListener("click", () => {

alert("Item Added To Cart");

});

});