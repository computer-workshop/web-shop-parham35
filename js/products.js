function readProductCard(card) {

    const oldPrice = card.querySelector(".old-price");
    const discount = card.querySelector(".discount-badge");

    return {
        id: Number(card.dataset.id),
        name: card.dataset.name,
        price: Number(card.dataset.price),
        category: card.dataset.category,
        image: card.querySelector("img").getAttribute("src"),
        description: card.querySelector("p").textContent.trim(),

        oldPrice: oldPrice ? oldPrice.textContent.trim() : "",
        discount: discount ? discount.textContent.trim() : ""
    };

}


function addProductToCart(product, qty = 1) {

    const cart = getCart();

    const existingProduct = cart.find(function (item) {

        return String(item.id) === String(product.id);

    });

    if (existingProduct) {

        existingProduct.qty += qty;

    } else {

        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            qty: qty
        });

    }

    saveCart(cart);

}


const productCards = document.querySelectorAll(".product-card");

for (const card of productCards) {

    const addButton = card.querySelector(".add-to-cart");

    addButton.addEventListener("click", function () {

        const product = readProductCard(card);

        addProductToCart(product);

    });


    const productLinks = card.querySelectorAll('a[href="product.html"]');

    for (const link of productLinks) {

        link.addEventListener("click", function () {

            const product = readProductCard(card);

            localStorage.setItem(
                "selectedProduct",
                JSON.stringify(product)
            );

        });

    }

}

