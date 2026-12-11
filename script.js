
document.addEventListener("DOMContentLoaded", function () {

    // ==================================
    // MENU
    // ==================================

    const menuToggle = document.getElementById("menuToggle");
    const mainMenu = document.getElementById("mainMenu");

    if (menuToggle && mainMenu) {

        menuToggle.addEventListener("click", function (event) {
            event.stopPropagation();

            const isOpen = mainMenu.classList.toggle("active");
            mainMenu.classList.toggle("show", isOpen);

            menuToggle.setAttribute("aria-expanded", isOpen);
        });

        mainMenu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                mainMenu.classList.remove("active", "show");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });

        document.addEventListener("click", function (event) {
            if (!event.target.closest(".menu-container")) {
                mainMenu.classList.remove("active", "show");
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });
    }


    // ==================================
    // PRODUCT SEARCH, FILTER AND SORT
    // ==================================

    const searchInput = document.getElementById("productSearch");
    const categoryFilter = document.getElementById("categoryFilter");
    const priceSort = document.getElementById("priceSort");
    const productCount = document.getElementById("productCount");
    const pagination = document.getElementById("pagination");
    const tableBody = document.querySelector("#products tbody");

    if (tableBody) {

        const originalRows = Array.from(tableBody.querySelectorAll("tr"));
        const productsPerPage = 5;

        let currentPage = 1;

        function getPrice(row) {
            return Number(
                row.cells[3].textContent.replace(/[^0-9.]/g, "")
            ) || 0;
        }

        function filterProducts() {

            const searchText = searchInput
                ? searchInput.value.trim().toLowerCase()
                : "";

            const selectedCategory = categoryFilter
                ? categoryFilter.value.toLowerCase()
                : "all";

            let filteredRows = originalRows.filter(function (row) {

                const productText = row.textContent.toLowerCase();

                const category = row.cells[1].textContent
                    .trim()
                    .toLowerCase();

                const matchesSearch = productText.includes(searchText);

                const matchesCategory =
                    selectedCategory === "all" ||
                    category.includes(selectedCategory) ||
                    (selectedCategory === "servers" &&
                     category.includes("server"));

                return matchesSearch && matchesCategory;
            });

            if (priceSort && priceSort.value === "low-high") {
                filteredRows.sort(function (a, b) {
                    return getPrice(a) - getPrice(b);
                });
            }

            if (priceSort && priceSort.value === "high-low") {
                filteredRows.sort(function (a, b) {
                    return getPrice(b) - getPrice(a);
                });
            }

            if (productCount) {
                productCount.textContent =
                    "Showing " + filteredRows.length + " products";
            }

            const totalPages = Math.ceil(
                filteredRows.length / productsPerPage
            );

            if (currentPage > totalPages) {
                currentPage = Math.max(1, totalPages);
            }

            originalRows.forEach(function (row) {
                row.style.display = "none";
            });

            const start = (currentPage - 1) * productsPerPage;

            const pageRows = filteredRows.slice(
                start,
                start + productsPerPage
            );

            pageRows.forEach(function (row) {
                row.style.display = "";
                tableBody.appendChild(row);
            });

            if (pagination) {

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
        }

        if (searchInput) {
            searchInput.addEventListener("input", function () {
                currentPage = 1;
                filterProducts();
            });
        }

        if (categoryFilter) {
            categoryFilter.addEventListener("change", function () {
                currentPage = 1;
                filterProducts();
            });
        }

        if (priceSort) {
            priceSort.addEventListener("change", function () {
                currentPage = 1;
                filterProducts();
            });
        }

        filterProducts();


        // ==================================
        // PRODUCT DETAILS POPUP
        // ==================================

        const productModal = document.getElementById("productModal");

        if (productModal) {

            const modalTitle = document.getElementById("modalTitle");
            const modalCategory = document.getElementById("modalCategory");
            const modalDescription = document.getElementById("modalDescription");
            const modalPrice = document.getElementById("modalPrice");
            const modalImage = document.getElementById("modalImage");
            const modalImage2 = document.getElementById("modalImage2");
            const closeModal = document.getElementById("closeModal");
            const orderButton = document.getElementById("orderButton");

            document.querySelectorAll(".view-details").forEach(function (button) {

                button.addEventListener("click", function () {

                    const row = this.closest("tr");

                    if (!row) return;

                    const cells = row.querySelectorAll("td");

                    const productName = cells[0].textContent.trim();
                    const productPrice = cells[3].textContent.trim();

                    // TELEGRAM ORDER LINK

                    if (orderButton) {

                        const message =
                            "Hello CATALOG STORE! I want to order:\n" +
                            "Product: " + productName + "\n" +
                            "Price: " + productPrice;

                        orderButton.href =
                            "https://t.me/Catalog35?text=" +
                            encodeURIComponent(message);
                    }

                    // PRODUCT DETAILS

                    if (modalTitle) {
                        modalTitle.textContent = productName;
                    }

                    if (modalCategory) {
                        modalCategory.textContent =
                            "Category: " + cells[1].textContent.trim();
                    }

                    if (modalDescription) {
                        modalDescription.textContent =
                            cells[2].textContent.trim();
                    }

                    if (modalPrice) {
                        modalPrice.textContent = productPrice;
                    }

                    // FIRST PRODUCT IMAGE

                    if (modalImage) {
                        modalImage.src = row.dataset.image || "";
                        modalImage.alt = productName;

                        modalImage.style.display =
                            row.dataset.image ? "block" : "none";
                    }

                    // SECOND PRODUCT IMAGE

                    if (modalImage2) {
                        modalImage2.src = row.dataset.image2 || "";
                        modalImage2.alt = productName + " - Image 2";

                        modalImage2.style.display =
                            row.dataset.image2 ? "block" : "none";
                    }

                    productModal.style.display = "flex";
                    productModal.classList.add("active");
                });
            });

            function closeProductModal() {
                productModal.style.display = "none";
                productModal.classList.remove("active");
            }

            if (closeModal) {
                closeModal.addEventListener("click", closeProductModal);
            }

            productModal.addEventListener("click", function (event) {
                if (event.target === productModal) {
                    closeProductModal();
                }
            });
        }
    }


    // ==================================
    // FULL-SIZE IMAGE VIEWER
    // ==================================

    const imageViewer = document.getElementById("imageViewer");
    const fullSizeImage = document.getElementById("fullSizeImage");

    if (imageViewer && fullSizeImage) {

        document.querySelectorAll(".modal-image-gallery img").forEach(
            function (image) {

                image.addEventListener("click", function () {

                    if (!this.src || this.style.display === "none") {
                        return;
                    }

                    fullSizeImage.src = this.src;

                    imageViewer.style.display = "flex";
                    imageViewer.classList.add("active");
                });
            }
        );

        function closeImageViewer() {
            imageViewer.style.display = "none";
            imageViewer.classList.remove("active");
        }

        const closeImageViewerButton =
            document.getElementById("closeImageViewer");

        if (closeImageViewerButton) {
            closeImageViewerButton.addEventListener(
                "click",
                closeImageViewer
            );
        }

        imageViewer.addEventListener("click", function (event) {
            if (event.target === imageViewer) {
                closeImageViewer();
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closeImageViewer();
            }
        });
    }

});
