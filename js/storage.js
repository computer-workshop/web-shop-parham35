function getCart() {

    const data = localStorage.getItem("cart");

    if (data === null) {
        return [];
    }

    return JSON.parse(data);

}

function saveCart(cart) {

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

}

function getOrders() {

    const data = localStorage.getItem("orders");

    if (data === null) {
        return [];
    }

    return JSON.parse(data);

}

function saveOrders(orders) {

    localStorage.setItem("orders", JSON.stringify(orders));

}

function updateCartCount() {

    const cart = getCart();

    let count = 0;

    for (const item of cart) {
        count += item.qty;
    }

    const cartCount = document.getElementById("cart-count");

    if (cartCount) {
        cartCount.textContent = count;
    }

}
updateCartCount();