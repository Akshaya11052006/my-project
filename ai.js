
// 🤖 NORMAL AI RECOMMENDATION
function getAIRecommendation(){

let skin = document.getElementById("skinType").value;
let budget = document.getElementById("budget").value;
let problem = document.getElementById("problem").value.toLowerCase();

let result = "<h3>AI Recommendation 🤖</h3>";

if(skin === "oily"){
result += "<p>Use Oil Control Face Wash 💧</p>";
}
else if(skin === "dry"){
result += "<p>Use Moisturizer + Serum 🧴</p>";
}
else{
result += "<p>Use Basic Skin Care Kit 👍</p>";
}

// budget logic
if(budget && budget < 500){
result += "<p>Budget Tip: Choose affordable products under ₹500 💰</p>";
}

// problem logic
if(problem.includes("acne")){
result += "<p>Use Anti-Acne Face Wash + Serum</p>";
}
else if(problem.includes("dark")){
result += "<p>Use Vitamin C Serum for glow ✨</p>";
}
else if(problem.includes("dry")){
result += "<p>Use Hydration Cream</p>";
}

document.getElementById("resultBox").innerHTML = result;

}



// 📸 CAMERA START
let video = document.getElementById("camera");

function startCamera(){

navigator.mediaDevices.getUserMedia({ video: true })
.then(stream => {
video.srcObject = stream;
})
.catch(err => {
alert("Camera access denied ❌");
});

}



// 📸 CAPTURE + FAKE AI ANALYSIS
function capture(){

let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");

ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

// loading
document.getElementById("resultBox").innerHTML = "Analyzing face... 🤖";

setTimeout(()=>{

// fake detection
let problems = ["Acne", "Dry Skin", "Oily Skin", "Dark Spots"];
let detected = problems[Math.floor(Math.random()*problems.length)];

let output = `<h3>Detected: ${detected}</h3>`;

// 🎯 PRODUCT SUGGESTION
if(detected === "Acne"){
output += `
<p>Recommended:</p>
<button onclick="addToCart('Face Serum',499,'serum1.png')">Serum ₹499</button>
`;
}
else if(detected === "Dry Skin"){
output += `
<button onclick="addToCart('Hydration Kit',799,'hair2.png')">Hydration Kit ₹799</button>
`;
}
else if(detected === "Oily Skin"){
output += `
<button onclick="addToCart('Face Wash',399,'baby1.png')">Face Wash ₹399</button>
`;
}
else{
output += `
<button onclick="addToCart('Sun Screen',899,'sun screen.png')">Sun Screen ₹899</button>
`;
}

document.getElementById("resultBox").innerHTML = output;

},2000);

}



// 🛒 ADD TO CART (same as index)
function addToCart(name, price, image){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let existing = cart.find(item => item.name === name);

if(existing){
existing.qty += 1;
}else{
cart.push({
name:name,
price:price,
image:image,
qty:1
});
}

localStorage.setItem("cart", JSON.stringify(cart));

alert("Added to cart 🛒");

}