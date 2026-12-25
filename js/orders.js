function renderOrders() {

    const orders = getOrders();

    const ordersList =
        document.getElementById("orders-list");

    const ordersEmpty =
        document.getElementById("orders-empty");

    const ordersTable =
        ordersList.closest("table");

    ordersList.innerHTML = "";

    if (orders.length === 0) {

        ordersEmpty.style.display = "block";
        ordersTable.style.display = "none";

        return;

    }

    ordersEmpty.style.display = "none";
    ordersTable.style.display = "table";

    for (const order of orders) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td></td>
            <td></td>
            <td></td>
            <td></td>
        `;

        const cells = row.querySelectorAll("td");

        cells[0].textContent = order.id;

        cells[1].textContent = order.date;

        const products = order.items.map(function (item) {

            return item.name + " × " + item.qty;

        });

        cells[2].textContent = products.join("، ");

        cells[3].textContent =
            order.total.toLocaleString("fa-IR") + " تومان";

        ordersList.appendChild(row);

    }

}

renderOrders();