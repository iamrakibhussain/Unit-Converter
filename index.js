const convertBtn = document.getElementById("convert-btn")
const inputUnit = document.getElementById("input-unit")
const meterFeet = document.getElementById("meter-feet")
const literGallon = document.getElementById("liter-gallon")
const kilogramPound = document.getElementById("kilogram-pound")


const onemeter = 3.281 //feet
const oneliter = 0.264 //gallon
const onekilogram = 2.204 // pound

convertBtn.addEventListener("click", ConvertTo);


function ConvertTo() {
    const value = Number(inputUnit.value)
    meterFeet.textContent = `${value} Meters = ${value*onemeter} Feet | ${value} Feet = ${(value/onemeter).toFixed(2)} Meters`;
    literGallon.textContent = `${value} Liters = ${value*oneliter} Gallons | ${value} Gallons= ${(value/oneliter).toFixed(2)} Liters`;
    kilogramPound.textContent = `${value} Kilograms = ${(value*onekilogram).toFixed(2)} Pounds | ${value} Pounds= ${(value/onekilogram).toFixed(2)} Kilograms`;
}