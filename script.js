let url = "https://dummyjson.com/products?limit=500";

let allProducts = [];

fetch(url)

    .then((res) => {

        return res.json();

    })

    .then((data) => {

        allProducts = [...data.products];

        console.log(allProducts);

        let main = document.querySelector("main");

        allProducts.map((el) => {

            let card = document.createElement("div");

            card.classList.add("card");

            let image = document.createElement("img");

            image.src = el.thumbnail;

            let title = document.createElement("h3");

            title.innerText = el.title;

            let price = document.createElement("p");

            price.innerText = "Rs " + Math.ceil(el.price * 95);

            let button = document.createElement("button");

            button.innerText = "Add To Cart";

            button.addEventListener("click", (e) => {

                e.stopPropagation();

                let cart = JSON.parse(localStorage.getItem("cart")) || [];

                let index = cart.findIndex((item) => item.id === el.id);

                if (index == -1) {

                    cart.push({
                        ...el,
                        quantity: 1
                    });

                }
                else {

                    cart[index].quantity++;

                }

                localStorage.setItem("cart", JSON.stringify(cart));

                window.location.href = "cart.html";

            });

            card.append(image, title, price, button);

            card.addEventListener("click", () => {

                window.location.href = "product.html?id=" + el.id;

            })

            main.append(card);

        })

    })

    .catch((err) => {

        console.log(err);

    })