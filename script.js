const form = document.getElementById("form");
const password = document.getElementById("password");
const confirm = document.getElementById("confirm");
const error = document.getElementById("error");
const strength = document.getElementById("strength");
const toggle = document.getElementById("togglePass");

// show hide password
toggle.addEventListener("click", () => {

if(password.type === "password"){
password.type = "text";
} else {
password.type = "password";
}

});

password.addEventListener("input", () => {

let value = password.value;

if(value.length < 6){
strength.innerText = "Weak Password";
strength.style.color = "red";
}
else if(value.length < 10){
strength.innerText = "Medium Password";
strength.style.color = "orange";
}
else{
strength.innerText = "Strong Password";
strength.style.color = "green";
}

});

form.addEventListener("submit", function(e){

e.preventDefault();

let terms = document.getElementById("terms").checked;
let name = document.getElementById("name").value;

if(password.value !== confirm.value){
error.innerText = "Passwords do not match";
return;
}

if(!terms){
error.innerText = "Please agree to Terms & Policy";
return;
}

error.innerText = "";

localStorage.setItem("username", name);

window.location.href = "welcome.html";

});