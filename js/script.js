// JavaScript Code - Book World
function updateDateTime() {
    const dateTimeElement = document.getElementById("currentDateTime");
    if (dateTimeElement) {
        const now = new Date();
        dateTimeElement.textContent = "Current Date & Time: " + now.toLocaleString();
    }
}

function calculateOrderTotal() {
    const bookSelect = document.getElementById("bookSelect");
    const quantityInput = document.getElementById("quantityInput");
    const subtotalDisplay = document.getElementById("subtotalDisplay");
    const shippingDisplay = document.getElementById("shippingDisplay");
    const totalDisplay = document.getElementById("totalDisplay");

    if (!bookSelect || !quantityInput) return;

    const selectedOption = bookSelect.options[bookSelect.selectedIndex];
    const unitPrice = parseFloat(selectedOption.getAttribute("data-price")) || 0;
    const quantity = parseInt(quantityInput.value, 10) || 0;

    const subtotal = unitPrice * quantity;
    const shipping = subtotal === 0 ? 0 : (quantity >= 3 ? 0 : 5);
    const total = subtotal + shipping;

    if (subtotalDisplay) subtotalDisplay.textContent = "$" + subtotal.toFixed(2);
    if (shippingDisplay) shippingDisplay.textContent = "$" + shipping.toFixed(2);
    if (totalDisplay) totalDisplay.textContent = "$" + total.toFixed(2);

    return { unitPrice, quantity, subtotal, shipping, total };
}

function handleOrderForm() {
    const form = document.getElementById("bookOrderForm");
    if (!form) return;

    const bookSelect = document.getElementById("bookSelect");
    const quantityInput = document.getElementById("quantityInput");
    const alertBox = document.getElementById("formAlert");

    bookSelect.addEventListener("change", calculateOrderTotal);
    quantityInput.addEventListener("input", calculateOrderTotal);
    calculateOrderTotal();

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("customerName").value.trim();
        const email = document.getElementById("customerEmail").value.trim();
        const phone = document.getElementById("customerPhone").value.trim();
        const book = bookSelect.value;
        const quantity = parseInt(quantityInput.value, 10);
        const notes = document.getElementById("notesInput").value.trim();

        if (name === "" || email === "" || phone === "" || book === "" || isNaN(quantity) || quantity < 1) {
            alertBox.textContent = "Please fill in all required fields and enter a valid quantity (1 or more).";
            alertBox.style.display = "block";
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            alertBox.textContent = "Please enter a valid email address.";
            alertBox.style.display = "block";
            return;
        }

        alertBox.style.display = "none";

        const costs = calculateOrderTotal();

        const orderData = {
            name: name,
            email: email,
            phone: phone,
            book: book,
            quantity: quantity,
            notes: notes || "None",
            subtotal: costs.subtotal.toFixed(2),
            shipping: costs.shipping.toFixed(2),
            total: costs.total.toFixed(2),
            submittedAt: new Date().toLocaleString()
        };

        localStorage.setItem("bookWorldOrder", JSON.stringify(orderData));
        alert("Order validated! Proceeding to your order summary page.");
        window.location.href = "confirmation.html";
    });
}

function displayOrderConfirmation() {
    const container = document.getElementById("orderDetailsContainer");
    if (!container) return;

    const savedOrder = localStorage.getItem("bookWorldOrder");
    if (!savedOrder) return;

    const order = JSON.parse(savedOrder);

    container.innerHTML = `
        <p><strong>Customer Name:</strong> ${order.name}</p>
        <p><strong>Email:</strong> ${order.email}</p>
        <p><strong>Phone:</strong> ${order.phone}</p>
        <p><strong>Selected Book:</strong> ${order.book}</p>
        <p><strong>Quantity:</strong> ${order.quantity}</p>
        <p><strong>Subtotal:</strong> $${order.subtotal}</p>
        <p><strong>Shipping:</strong> $${order.shipping}</p>
        <p><strong>Total Cost:</strong> $${order.total}</p>
        <p><strong>Notes:</strong> ${order.notes}</p>
        <p><strong>Submitted On:</strong> ${order.submittedAt}</p>
    `;
}

function setupAboutPageFeatures() {
    const toggleBtn = document.getElementById("togglePolicyBtn");
    const policyBox = document.getElementById("shippingPolicyBox");
    const styleBtn = document.getElementById("highlightThemeBtn");
    const missionCard = document.getElementById("missionCard");

    if (toggleBtn && policyBox) {
        toggleBtn.addEventListener("click", function () {
            if (policyBox.style.display === "block") {
                policyBox.style.display = "none";
            } else {
                policyBox.style.display = "block";
            }
        });
    }

    if (styleBtn && missionCard) {
        let highlighted = false;
        styleBtn.addEventListener("click", function () {
            highlighted = !highlighted;
            if (highlighted) {
                missionCard.style.backgroundColor = "#fffbeb";
                missionCard.style.borderColor = "#d97706";
            } else {
                missionCard.style.backgroundColor = "#ffffff";
                missionCard.style.borderColor = "#cbd5e1";
            }
        });
    }
}

function setupHomePageFeatures() {
    const swapBtn = document.getElementById("swapFeaturedBtn");
    const featuredImg = document.getElementById("featuredImg");
    const featuredTitle = document.getElementById("featuredTitle");

    if (swapBtn && featuredImg && featuredTitle) {
        let toggled = false;
        swapBtn.addEventListener("click", function () {
            toggled = !toggled;
            if (toggled) {
                featuredImg.src = "images/book2.jpg";
                featuredImg.alt = "Modern Web Design Book";
                featuredTitle.textContent = "Modern Web Design ($30)";
            } else {
                featuredImg.src = "images/book1.jpg";
                featuredImg.alt = "Clean Code Basics Book";
                featuredTitle.textContent = "Clean Code Basics ($25)";
            }
        });
    }
}

document.addEventListener("DOMContentLoaded", function () {
    updateDateTime();
    handleOrderForm();
    displayOrderConfirmation();
    setupAboutPageFeatures();
    setupHomePageFeatures();
});
