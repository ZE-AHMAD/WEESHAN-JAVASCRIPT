const productsContainer = document.querySelector("#products-container");

export function renderProducts(products) {
  products.forEach((product) => {
    const productCard = document.createElement("div");
    productCard.classList.add("product-card");

    const productTitle = document.createElement("h3");
    productTitle.textContent = product.title;

    const productImg = document.createElement("img");
    productImg.src = product.thumbnail;
    productImg.alt = product.title;

    const productPrice = document.createElement("div");
    productPrice.classList.add("product-price");
    productPrice.textContent = `$${product.price}`;

    const productDescription = document.createElement("div");
    productDescription.classList.add("product-description");
    productDescription.textContent = product.description;

    productCard.append(
      productTitle,
      productImg,
      productPrice,
      productDescription
    );

    productsContainer.appendChild(productCard);
  });
}