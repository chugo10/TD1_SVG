const zones = {
    1: document.querySelector("#zone-1"),
    2: document.querySelector("#zone-2"),
    3: document.querySelector("#zone-3"),
    4: document.querySelector("#zone-4"),
    5: document.querySelector("#zone-5")
};

let activeZone = 1;

/* DESIGN */

let design = {
    1: "#ff7f00",
    2: "#93898a",
    3: "#a82b29",
    4: "#ff7f00",
    5: "#ff7f00"
};

/* CLICK ZONE */

document.querySelectorAll(".zones button").forEach(btn => {
    btn.onclick = () => {
        activeZone = btn.dataset.zone;

        document.querySelectorAll(".zones button").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
    };
});

/* CLICK COULEUR */

document.querySelectorAll(".color").forEach(c => {
    c.onclick = e => {
        const color = e.target.dataset.hex;

        document.querySelectorAll(".color").forEach(col => col.classList.remove("active"));
        c.classList.add("active");

        colorizeZone(activeZone, color);
    };
});

/* COLOR PICKER */

window.changeColor = function (picker) {
    colorizeZone(activeZone, "#" + picker.toString());
};

/* COLORIZE */

function colorizeZone(zoneId, color) {
    const group = zones[zoneId];
    if (!group) return;

    group.querySelectorAll("path").forEach(p => {
        p.style.fill = color;
    });

    design[zoneId] = color;
}

/* SAVE */

document.querySelector(".save-btn").addEventListener("click", () => {
    localStorage.setItem("vesteDesign", JSON.stringify(design));
    alert("Design sauvegardé 💾");
});

/* LOAD */

window.addEventListener("DOMContentLoaded", () => {
    const saved = localStorage.getItem("vesteDesign");
    if (!saved) return;

    const loaded = JSON.parse(saved);

    Object.entries(loaded).forEach(([zone, color]) => {
        colorizeZone(zone, color);
    });
});

/* ===== AJOUT PANIER ===== */

document.querySelector(".add-cart-btn").addEventListener("click", () => {

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const item = {
        id: Date.now(),
        product: "Veste personnalisée",
        price: 120,
        design: design
    };

    cart.push(item);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Ajouté au panier 🛒");
});