// Global Variables
let card = document.getElementById('card');
let name = document.getElementById('name');
let role = document.getElementById('role');
let desc = document.getElementById('desc');
let img = document.getElementById('exactImg');
let line = document.getElementById('line');

function showCard() {
    card.style.display = "flex";
    card.style.flexDirection = "column";
}

function hideCard() {
    card.style.display = "none";
}

function changeName() {
    var newName = prompt("Enter Value Of New Name");
    name.innerHTML = "<b>Name: </b>" + newName;
}

function changeRole() {
    var newRole = prompt("Enter Value Of New Role");
    role.innerHTML = "<b>Role: </b>" + newRole;
}

function changeDesc() {
    var newDesc = prompt("Enter Value Of New Desc");
    desc.innerHTML = "<b>Desc: </b>" + newDesc;
}

function changeBackground() {
    var newBackground = prompt("Enter Value Of Background Color");
    card.style.backgroundColor = newBackground;
}

function changeTextColor() {
    var newTextColor = prompt("Enter Value Of Text Color");
    card.style.color = newTextColor;
}

function lineColor() {
    var newLineColor = prompt("Enter Value Of Line Color");
    line.style.backgroundColor = newLineColor;
}

function increaseFontSize() {
    var increasedFontSize = prompt("Enter Value Of Font Size (without px)");
    card.style.fontSize = increasedFontSize + "px";
}

function boldText() {
    card.style.fontWeight = 600;
}

function addBorder() {
    var borderSize = prompt("Border Size in Pixels (without px)");
    var borderColor = prompt("Border Color");
    card.style.border = `${borderSize}px solid ${borderColor}`;
}

function roundedBorder() {
    var roundedBorder = prompt("Border Radius Value (without px)");
    card.style.borderRadius = roundedBorder + "px";
}

function centerText() {
    card.style.textAlign = "center";
}

function addPadding() {
    var paddingVal = prompt("Enter Value Of Padding (without px)");
    card.style.padding = paddingVal + "px";
}

function addMargin() {
    var marginVal = prompt("Enter Value Of Margin (without px)");
    card.style.margin = marginVal + "px";
}

function changeLogo() {
    var imageLink = prompt("Enter Image Link Address");
    img.src = imageLink;
}