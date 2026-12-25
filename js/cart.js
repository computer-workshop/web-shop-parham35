function renderCart() {

    const cart = getCart();

    const cartItems = document.getElementById("cart-items");
    const cartEmpty = document.getElementById("cart-empty");
    const cartLayout = document.querySelector(".cart-layout");

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartEmpty.style.display = "block";
        cartLayout.style.display = "none";
    } else {
        cartEmpty.style.display = "none";
        cartLayout.style.display = "grid";
    }

    for (let i = 0; i < cart.length; i++) {

        const item = cart[i];
        const itemTotal = item.price * item.qty;

        total += itemTotal;

        const article = document.createElement("article");
        article.className = "cart-item";

        article.innerHTML = `
            <div class="cart-item-info">
                <img>
                <div>
                    <h2></h2>
                    <p></p>
                </div>
            </div>

            <div class="quantity-control">
                <button class="increase" type="button">+</button>
                <span class="quantity"></span>
                <button class="decrease" type="button">−</button>
            </div>

            <div class="cart-item-total">
                <span>جمع</span>
                <strong></strong>
            </div>

            <button class="remove-item" type="button">
                حذف
            </button>
        `;

        article.querySelector("img").src = item.image;
        article.querySelector("img").alt = item.name;
        article.querySelector("h2").textContent = item.name;

        article.querySelector("p").textContent =
            "قیمت واحد: " + item.price.toLocaleString("fa-IR") + " تومان";

        article.querySelector(".quantity").textContent = item.qty;

        article.querySelector("strong").textContent =
            itemTotal.toLocaleString("fa-IR") + " تومان";

        article.querySelector(".increase").addEventListener("click", function () {

            item.qty++;
            saveCart(cart);
            renderCart();

        });

        article.querySelector(".decrease").addEventListener("click", function () {

            if (item.qty > 1) {
                item.qty--;
                saveCart(cart);
                renderCart();
            }

        });

        article.querySelector(".remove-item").addEventListener("click", function () {

            cart.splice(i, 1);
            saveCart(cart);
            renderCart();

        });

        cartItems.appendChild(article);

    }

    document.getElementById("cart-subtotal").textContent =
        total.toLocaleString("fa-IR") + " تومان";

    document.getElementById("cart-total").textContent =
        total.toLocaleString("fa-IR") + " تومان";

}

renderCart();