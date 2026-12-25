const paymentForm =
    document.getElementById("payment-form");

paymentForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const cart = getCart();

    if (cart.length === 0) {

        alert("سبد خرید شما خالی است.");
        return;

    }

    let total = 0;

    const items = [];

    for (const item of cart) {

        total += item.price * item.qty;

        items.push({
            name: item.name,
            qty: item.qty
        });

    }

    const order = {

        id: Date.now(),

        date: new Date().toLocaleDateString("fa-IR"),

        items: items,

        total: total

    };

    const orders = getOrders();

    orders.unshift(order);

    saveOrders(orders);

    saveCart([]);

    window.location.href = "success.html";

});