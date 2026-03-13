let foods = []
let totalDonations = 0
let totalClaimed = 0

function addFood(){
let restaurant = document.getElementById("restaurant").value
let food = document.getElementById("food").value
let quantity = document.getElementById("quantity").value
let location = document.getElementById("location").value

if(restaurant === "" || food === ""){
alert("Please enter details")
return
}

let item = {
restaurant: restaurant,
food: food,
quantity: quantity,
location: location,
status: "Available",
time: Date.now()
}

foods.push(item)

totalDonations++

updateStats()
displayFood()

document.getElementById("restaurant").value = ""
document.getElementById("food").value = ""
document.getElementById("quantity").value = ""
document.getElementById("location").value = ""
}

function displayFood(){
let list = document.getElementById("foodList")
list.innerHTML = ""

foods.forEach((item,index)=>{

let now = Date.now()

let diff = now - item.time

let minutes = Math.floor(diff / 60000)

let expiry = 60 - minutes

if(expiry <= 0){
item.status = "Expired"
}

list.innerHTML += `

<div class="food-card">

<h3 class="text-xl font-bold">${item.food}</h3>

<p class="text-gray-600 mt-2">
From: ${item.restaurant}
</p>

<p>Quantity: ${item.quantity}</p>

<p>Location: ${item.location}</p>

<p class="text-green-600 font-semibold mt-1">
${item.status}
</p>

<p class="text-sm text-gray-500">
Expires in: ${expiry > 0 ? expiry + " min" : "Expired"}
</p>

<button onclick="claimFood(${index})" class="claim-btn">
Claim Food
</button>

</div>

`
})
}
function claimFood(index){

if(foods[index].status === "Available"){

foods[index].status = "Claimed"

totalClaimed++

updateStats()

displayFood()

}

}
function updateStats(){
document.getElementById("donations").innerText = totalDonations
document.getElementById("claimed").innerText = totalClaimed
}
function searchFood(){
let search = document.getElementById("search").value.toLowerCase()
let cards = document.querySelectorAll(".food-card")
cards.forEach(card => {

if(card.innerText.toLowerCase().includes(search)){
card.style.display = "block"
}
else{
card.style.display = "none"
}

})
}
setInterval(displayFood,30000)