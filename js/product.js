const selectedData = localStorage.getItem("selectedProduct");


if (selectedData === null) {

    window.location.replace("products.html");

} else {

    const product = JSON.parse(selectedData);

    const details = document.querySelector(".product-details");

    details.dataset.id = product.id;


    // نام محصول

    document.querySelector(".purchase-info h1").textContent =
        product.name;


    // عنوان صفحه

    document.title = "300 | " + product.name;


    // مسیر صفحه

    document.querySelector('.breadcrumb [aria-current="page"]').textContent =
        product.name;


    // تصویر محصول

    const image = document.querySelector(".detail-image img");

    image.src = product.image;
    image.alt = product.name;


    // قیمت محصول

    const priceText = product.price.toLocaleString("fa-IR") + " تومان";

    document.querySelector(".purchase-info .price").textContent =
        priceText;


    // قیمت قبلی

    const oldPrice = document.querySelector(".purchase-info .old-price");

    if (product.oldPrice) {

        oldPrice.textContent = product.oldPrice;
        oldPrice.style.display = "";

    } else {

        oldPrice.style.display = "none";

    }


    // نشان تخفیف

    const discount = document.querySelector(".detail-image .discount-badge");

    if (product.discount) {

        discount.textContent = product.discount;
        discount.style.display = "";

    } else {

        discount.style.display = "none";

    }


    // توضیحات محصول

    document.querySelector(".product-description p").textContent =
        product.description;


    // مشخصات محصول

    let categoryName = "";

    if (product.category === "beans") {

        categoryName = "دانه قهوه";

    } else if (product.category === "ground") {

        categoryName = "قهوه آسیاب‌شده";

    } else if (product.category === "instant") {

        categoryName = "قهوه فوری";

    }

    document.getElementById("spec-name").textContent =
        product.name;

    document.getElementById("spec-category").textContent =
        categoryName;

    document.getElementById("spec-price").textContent =
        priceText;


    // افزودن به سبد خرید

    const addButton = document.querySelector(".detail-cart-button");

    addButton.addEventListener("click", function (event) {

        event.preventDefault();

        const quantity = Number(
            document.getElementById("quantity").value
        );

        if (!Number.isInteger(quantity) || quantity < 1) {

            alert("تعداد محصول باید یک عدد صحیح مثبت باشد.");
            return;

        }

        addProductToCart(product, quantity);

        window.location.href = "cart.html";

    });

}