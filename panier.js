const container = document.getElementById("cart-container");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

if (cart.length === 0) {
    container.innerHTML = "<p>Panier vide 😢</p>";
}

/* AFFICHAGE */

function renderCart() {

    container.innerHTML = "";

    cart.forEach((item, index) => {

        const div = document.createElement("div");
        div.classList.add("cart-item");

        /* COLORS PREVIEW */
        let colorsHTML = "";

        Object.values(item.design).forEach(color => {
            colorsHTML += `<div class="color-box" style="background:${color}"></div>`;
        });

        div.innerHTML = `
            <img src="veste_mirror.jpg">

            <div class="cart-info">
                <h3>${item.product}</h3>
                <p>${item.price} €</p>

                <div class="colors-preview">
                    ${colorsHTML}
                </div>
            </div>

            <button class="delete-btn" data-index="${index}">✕</button>
        `;

        container.appendChild(div);
    });

    /* DELETE */

    document.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const index = btn.dataset.index;

            cart.splice(index, 1);

            localStorage.setItem("cart", JSON.stringify(cart));

            renderCart();
        });
    });
}

renderCart();