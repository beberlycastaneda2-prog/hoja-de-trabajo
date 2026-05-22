let num1 = document.getElementById("num1")
let num2 = document.getElementById("num2")
let A1 = document.getElementById("A1")
let A2 = document.getElementById("A2")
let A3 = document.getElementById("A3")
let A4 = document.getElementById("A4")
let final=document.getElementById("final")

A1.addEventListener("click", SUM)
function SUM() {
let A5=Number(num1.value)
let A6=Number(num2.value)

let resultado
resultado=A5+A6
 final.textContent=resultado
}


A2.addEventListener("click", res)
function res() {
let A5=Number(num1.value)
let A6=Number(num2.value)

let resultado
resultado=A5-A6
 final.textContent=resultado
}


A3.addEventListener("click", mul)
function mul() {
let A5=Number(num1.value)
let A6=Number(num2.value)

let resultado
resultado=A5*A6
 final.textContent=resultado
}


A4.addEventListener("click", divi)
function divi() {
let A5=Number(num1.value)
let A6=Number(num2.value)

let resultado
resultado=A5/A6
 final.textContent=resultado
}