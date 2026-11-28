
document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("productSearch");
    const categoryFilter = document.getElementById("categoryFilter");
    const priceSort = document.getElementById("priceSort");
    const productCount = document.getElementById("productCount");
    const pagination = document.getElementById("pagination");
    const tableBody = document.querySelector("#products tbody");

    const originalRows = Array.from(tableBody.querySelectorAll("tr"));

    const productsPerPage = 5;
    let currentPage = 1;

    function getPrice(row) {
        return Number(row.cells[3].textContent.replace(/[^0-9.]/g, "")) || 0;
    }

    function filterProducts() {

        const searchText = searchInput.value.trim().toLowerCase();
        const selectedCategory = categoryFilter.value;

        const filteredRows = originalRows.filter(function (row) {

            const productText = row.textContent.toLowerCase();
            const category = row.cells[1].textContent.toLowerCase();

            const matchesSearch = productText.includes(searchText);

            const matchesCategory =
                selectedCategory === "all" ||
                category.includes(selectedCategory);

            return matchesSearch && matchesCategory;
        });

        if (priceSort.value === "low-high") {
            filteredRows.sort((a, b) => getPrice(a) - getPrice(b));
        } else if (priceSort.value === "high-low") {
            filteredRows.sort((a, b) => getPrice(b) - getPrice(a));
        }

        productCount.textContent =
            "Showing " + filteredRows.length + " products";

        const totalPages = Math.ceil(filteredRows.length / productsPerPage);

        if (currentPage > totalPages) {
            currentPage = Math.max(1, totalPages);
        }

        originalRows.forEach(row => row.style.display = "none");

        const start = (currentPage - 1) * productsPerPage;
        const pageRows = filteredRows.slice(start, start + productsPerPage);

        pageRows.forEach(row => {
            row.style.display = "";
            tableBody.appendChild(row);
        });

        pagination.innerHTML = "";

        for (let i = 1; i <= totalPages; i++) {

            const button = document.createElement("button");

            button.textContent = i;
            button.className = "page-button";

            if (i === currentPage) {
                button.classList.add("active");
            }

            button.addEventListener("click", function () {
                currentPage = i;
                filterProducts();
            });

            pagination.appendChild(button);
        }
    }

    searchInput.addEventListener("input", function () {
        currentPage = 1;
        filterProducts();
    });

    categoryFilter.addEventListener("change", function () {
        currentPage = 1;
        filterProducts();
    });

    priceSort.addEventListener("change", function () {
        currentPage = 1;
        filterProducts();
    });
// OPEN PRODUCT DETAILS POPUP


// OPEN PRODUCT DETAILS POPUP

document.querySelectorAll(".view-details").forEach(function (button) {

    button.addEventListener("click", function () {

        const row = this.closest("tr");
        const cells = row.querySelectorAll("td");

        document.getElementById("modalTitle").textContent =
            cells[0].textContent.trim();

        document.getElementById("modalCategory").textContent =
            "Category: " + cells[1].textContent.trim();

        document.getElementById("modalDescription").textContent =
            cells[2].textContent.trim();

        document.getElementById("modalPrice").textContent =
            cells[3].textContent.trim();
const modalImage = document.getElementById("modalImage");
const modalImage2 = document.getElementById("modalImage2");

modalImage.src = row.dataset.image || "";
modalImage.alt = cells[0].textContent.trim();
modalImage.style.display = row.dataset.image ? "block" : "none";

modalImage2.src = row.dataset.image2 || "";
modalImage2.alt = cells[0].textContent.trim() + " - Image 2";
modalImage2.style.display = row.dataset.image2 ? "block" : "none";

        productModal.style.display = "flex";

    });

});

// CLOSE POPUP

document.getElementById("closeModal").addEventListener("click", function () {
    productModal.style.display = "none";
});

// CLOSE WHEN CLICKING OUTSIDE

productModal.addEventListener("click", function (event) {

    if (event.target === productModal) {
        productModal.style.display = "none";
    }

});

// CLOSE WHEN CLICKING OUTSIDE

productModal.addEventListener("click", function (event) {

    if (event.target === productModal) {
        productModal.style.display = "none";
    }

});


// CLOSE WHEN CLICKING OUTSIDE

document.getElementById("productModal").addEventListener("click", function (event) {

    if (event.target === this) {
        this.style.display = "none";
    }

});
    filterProducts();

});

// OPEN FULL-SIZE PRODUCT IMAGE

const imageViewer = document.getElementById("imageViewer");
const fullSizeImage = document.getElementById("fullSizeImage");

document.querySelectorAll(".modal-image-gallery img").forEach(function (image) {

    image.addEventListener("click", function () {

        if (!this.src || this.style.display === "none") return;

        fullSizeImage.src = this.src;
        imageViewer.style.display = "flex";

    });

});

// CLOSE FULL-SIZE IMAGE

document.getElementById("closeImageViewer").addEventListener("click", function () {
    imageViewer.style.display = "none";
});

// CLOSE WHEN CLICKING OUTSIDE THE IMAGE

imageViewer.addEventListener("click", function (event) {

    if (event.target === imageViewer) {
        imageViewer.style.display = "none";
    }

});

// CLOSE WITH ESCAPE KEY

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        imageViewer.style.display = "none";
    }

});