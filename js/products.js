function addProductToCart(product) {

    const cart = getCart();

    const existingProduct = cart.find(function (item) {

        return item.id === product.id;

    });

    if (existingProduct) {

        existingProduct.qty += product.qty;

    } else {

        cart.push(product);

    }

    saveCart(cart);

}

const cards = document.querySelectorAll(".product-card");

for (const card of cards) {

    const button = card.querySelector(".add-to-cart");

    button.addEventListener("click", function () {

        const product = {

            id: Number(card.dataset.id),
            name: card.dataset.name,
            price: Number(card.dataset.price),
            image: card.querySelector("img").getAttribute("src"),
            qty: 1

        };

        addProductToCart(product);

    });

}

