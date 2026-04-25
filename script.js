document.addEventListener("DOMContentLoaded", function () {

    // NAV BURGER
    const burger = document.getElementById("burger");
    const nav = document.getElementById("main-nav");

    if (burger && nav) {
        burger.addEventListener("click", () => {
            nav.classList.toggle("open");
        });
    }

    // CONFIGURATEUR

    const zones = {
        1: document.querySelector("#zone-1"),
        2: document.querySelector("#zone-2"),
        3: document.querySelector("#zone-3"),
        4: document.querySelector("#zone-4"),
        5: document.querySelector("#zone-5")
    };

    let activeZone = 1;

    document.querySelectorAll(".zones button").forEach(btn => {
        btn.onclick = () => {
            activeZone = btn.dataset.zone;
        };
    });

    document.querySelectorAll(".color").forEach(c => {
        c.onclick = e => {
            const hex = e.target.dataset.hex;
            colorizeZone(activeZone, hex);
        };
    });

    window.changeColor = function (picker) {
        colorizeZone(activeZone, picker.toHEXString());
    };

    function colorizeZone(zoneId, color) {
        const group = zones[zoneId];
        if (!group) return;
        group.querySelectorAll("path").forEach(p => {
            p.style.fill = color;
        });
    }

});
