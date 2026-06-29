let data = new URLSearchParams(window.location.search);

let id = data.get("id");

console.log(id);

let url = "https://dummyjson.com/products/" + id;

fetch(url)

    .then((res) => {

        return res.json();

    })

    .then((data) => {

        console.log(data);

        let main = document.querySelector("main");

        let card = document.createElement("div");

        card.classList.add("card");

        let image = document.createElement("img");

        image.src = data.thumbnail;

        let title = document.createElement("h3");

        title.innerText = data.title;

        let description = document.createElement("p");

        description.innerText = data.description;

        let price = document.createElement("p");

        price.innerText = "₹ " + Math.ceil(data.price * 95);

        let category = document.createElement("p");

        category.innerText = "Category : " + data.category;

        let button = document.createElement("button");

        button.innerText = "Add To Cart";

        button.addEventListener("click", () => {

            let cart = JSON.parse(localStorage.getItem("cart")) || [];

            let index = cart.findIndex((item) => item.id === data.id);

            if (index == -1) {

                cart.push({
                    ...data,
                    quantity: 1
                });

            }
            else {

                cart[index].quantity++;

            }

            localStorage.setItem("cart", JSON.stringify(cart));

            window.location.href = "cart.html";

        });

        card.append(

            image,

            title,

            description,

            category,

            price,

            button

        );

        main.append(card);

    })

    .catch((err) => {

        console.log(err);

    })