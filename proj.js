
var baseFare = 50; 
var perKMrate = 15; 
var baseKM = 2;

function calculateFare(){

var distance = document.getElementById("distance").value;

var discount = document.getElementById("discount").value;

distance = Number(distance);

var extraKM = Math.max(0, distance - baseKM);

var extraCost = extraKM * perKMrate;

var totalFare = baseFare + extraCost;

totalFare = totalFare * discount;

totalFare = Math.round(totalFare);

document.getElementById("fare").innerHTML = totalFare;

}