
let cart = 0;

function addToCart(){
    cart = cart + 1;

    document.getElementById("cart-count").innerHTML = cart;

    alert("Product added to cart!");
}

function subscribe(){
    let email = document.querySelector(".subscribe input").value;

    if(email == ""){
        alert("Please enter your email!");
    }
    else{
        alert("Thank you for subscribing!");
    }
}

function sendMessage(){
    let name = document.querySelector(".contact-form input").value;
    let email = document.querySelectorAll(".contact-form input")[1].value;

    if(name == "" || email == ""){
        alert("Please fill in all required fields!");
    }
    else{
        alert("Your message has been sent!");
    }
}

let phones = [
    "iPhone 16 Pro Max",
    "Samsung Galaxy S25",
    "Xiaomi 15 Ultra",
    "iPhone 15 Pro",
    "Samsung Galaxy Z Flip",
    "Google Pixel 9",
    "Oppo Find X8",
    "Vivo X200 Pro"
];

for(let i = 0; i < phones.length; i++){
    console.log(phones[i]);
}

let number = 1;

while(number <= 5){
    console.log("PHONE SHOP");
    number++;
}
