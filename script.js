let cartCount = Number(localStorage.getItem("cartCount")) || 0;
let totalPrice = Number(localStorage.getItem("totalPrice")) || 0;

document.getElementById("cart-count").innerText = cartCount;
document.getElementById("items").innerText = cartCount;

if(document.getElementById("total-price")){
    document.getElementById("total-price").innerText = totalPrice;
}

function addToCart(price){

    cartCount++;
    totalPrice += Number(price);

    document.getElementById("cart-count").innerText = cartCount;
    document.getElementById("items").innerText = cartCount;
    document.getElementById("total-price").innerText = totalPrice;

    localStorage.setItem("cartCount", cartCount);
    localStorage.setItem("totalPrice", totalPrice);

    alert("Product Added Successfully!");
}

function clearCart(){

    cartCount = 0;
    totalPrice = 0;

    document.getElementById("cart-count").innerText = 0;
    document.getElementById("items").innerText = 0;
    document.getElementById("total-price").innerText = 0;

    localStorage.removeItem("cartCount");
    localStorage.removeItem("totalPrice");

    alert("Cart Cleared!");
}

function scrollToProducts(){

    document
    .getElementById("products")
    .scrollIntoView({
        behavior:"smooth"
    });

}

function searchProducts(){

    let input =
    document.getElementById("search")
    .value
    .toLowerCase();

    let cards =
    document.querySelectorAll(".product-card");

    cards.forEach(card=>{

        let title =
        card.querySelector("h3")
        .innerText
        .toLowerCase();

        if(title.includes(input)){
            card.style.display="block";
        }else{
            card.style.display="none";
        }

    });
}

function toggleTheme(){

    document.body.classList.toggle("dark-mode");

    let mode =
    document.body.classList.contains("dark-mode")
    ? "dark"
    : "light";

    localStorage.setItem("theme", mode);
}

window.onload=()=>{

    if(localStorage.getItem("theme")==="dark"){
        document.body.classList.add("dark-mode");
    }

};

function filterProducts(category){

    let products =
    document.querySelectorAll(".product-card");

    products.forEach(product=>{

        if(category==="all"){
            product.style.display="block";
        }
        else if(product.classList.contains(category)){
            product.style.display="block";
        }
        else{
            product.style.display="none";
        }

    });

}
function buyNow(product,price){

    alert(
        "Order Placed Successfully!\n\n" +
        "Product: " + product +
        "\nPrice: ₹" + price
    );

}

function buyAll(){

    alert(
        "Thank You For Shopping With ShopEase!\n\n" +
        "Your Order Has Been Placed Successfully."
    );

}