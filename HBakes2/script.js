console.log("Script Loaded");

document.addEventListener("DOMContentLoaded", () => {

    // Home Page Buttons
    const shopBtn = document.querySelector("#bakery_description button");

    if (shopBtn) {
        shopBtn.addEventListener("click", () => {
            window.location.href = "Menu.html";
        });
    }

    const footerBtn = document.querySelector("footer button");

    if (footerBtn) {
        footerBtn.addEventListener("click", () => {
            window.location.href = "Contact.html";
        });
    }

    const aboutBtn = document.querySelector("#visit_one button");

    if (aboutBtn) {
        aboutBtn.addEventListener("click", () => {
            window.location.href = "Contact.html";
        });
    }

    // Cart Functionality
    const cartQuantity = document.getElementById("cart_quantity");
    const cartPrice = document.getElementById("cart_price");

    let totalItems = 0;
    let totalPrice = 0;

    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        const plusBtn = card.querySelector(".plus");
        const minusBtn = card.querySelector(".minus");
        const quantityEl = card.querySelector(".quantity");
        const addBtn = card.querySelector(".addToCart button");

        let quantity = 0;

        const priceText = card.querySelector(".card_info p").textContent;
        const itemPrice = parseInt(priceText.replace(/[^\d]/g, ""));

        plusBtn.addEventListener("click", () => {
            quantity++;
            quantityEl.textContent = quantity;
        });

        minusBtn.addEventListener("click", () => {
            if (quantity > 0) {
                quantity--;
                quantityEl.textContent = quantity;
            }
        });

        addBtn.addEventListener("click", () => {

            if (quantity === 0) {
                alert("Please select quantity first!");
                return;
            }

            totalItems += quantity;
            totalPrice += quantity * itemPrice;

            if (cartQuantity) {
                cartQuantity.textContent = totalItems;
            }

            if (cartPrice) {
                cartPrice.textContent = `₹${totalPrice}.00`;
            }

            alert("Item added to cart!");

            quantity = 0;
            quantityEl.textContent = 0;
        });

    });

});