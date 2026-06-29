let cart = JSON.parse(localStorage.getItem("cart")) || [];

console.log(cart);

let left = document.querySelector(".left");

let total = 0;

cart.map((el) => {

    let card = document.createElement("div");

    card.classList.add("cartCard");

    let image = document.createElement("img");

    image.src = el.thumbnail;

    let box = document.createElement("div");

    let title = document.createElement("h3");

    title.innerText = el.title;

    let price = document.createElement("p");

    let singlePrice = Math.ceil(el.price * 95);

    price.innerText = "₹ " + singlePrice + " × " + el.quantity + " = ₹ " + (singlePrice * el.quantity);

    let minus = document.createElement("button");

    minus.innerText = "-";

    let quantity = document.createElement("span");

    quantity.innerText = el.quantity;

    let plus = document.createElement("button");

    plus.innerText = "+";

    plus.addEventListener("click", () => {

        el.quantity++;

        localStorage.setItem("cart", JSON.stringify(cart));

        location.reload();

    });

    minus.addEventListener("click", () => {

        if (el.quantity > 1) {

            el.quantity--;

        }
        else {

            cart = cart.filter((item) => item.id != el.id);

        }

        localStorage.setItem("cart", JSON.stringify(cart));

        location.reload();

    });





    total = total + (singlePrice * el.quantity);
    box.append(

        title,

        price,

        minus,

        quantity,

        plus

    );

    card.append(image, box);

    left.append(card);

})

let totalPrice = document.querySelector(".total");

totalPrice.innerText = "Total : ₹ " + total;