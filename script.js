// =========================
// FILM N FUEL
// =========================

// Customize button
function openCustomize(productName) {

    const productTitle =
        document.getElementById("custom-product-name");

    const customizeSection =
        document.getElementById("customize-section");

    if (productTitle && customizeSection) {

        productTitle.textContent = productName;

        customizeSection.scrollIntoView({
            behavior: "smooth"
        });
    }
}