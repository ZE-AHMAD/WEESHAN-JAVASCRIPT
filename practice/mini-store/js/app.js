// import { getProducts } from "./api.js";
// import { renderProducts } from "./products.js";

// async function initializationStore() {
//   let products = await getProducts();
//   renderProducts(products)
// }
// initializationStore();

//all in one place
const productsContainer = document.querySelector("#products-container");
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
// console.log(productsCont);
let allProduct = [];
async function fetchData() {
  try {
    const response = await fetch("https://dummyjson.com/products");
    if (!response.ok) {
      throw new Error(`product fetching failed`);
    }
    const data = await response.json();
    allProduct = data.products;
    showProducts(allProduct);
    // console.log(data);
  } catch (error) {
    console.log(`data failed to fetch ${error}`);
  }
}
fetchData();
function showProducts(product) {
  if (!productsContainer) return;
  productsContainer.innerHTML = "";

  product.forEach((product) => {
    const productForm = document.createElement("div");
    productForm.classList.add("product-form");

    const productTitle = document.createElement("h3");
    productTitle.textContent = product.title;

    const productImg = document.createElement("img");
    productImg.src = product.thumbnail;
    productImg.alt = product.title;

    const productPrice = document.createElement("div");
    productPrice.classList.add("product-price");
    productPrice.textContent = `$${product.price}`;

    productForm.append(productTitle, productImg, productPrice);
    productsContainer.appendChild(productForm);
  });
}

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const inputText = searchInput.value.toLowerCase();
  if (inputText === "") {
    showProducts(allProduct);
    return;
  }
  const matchingProduct = allProduct.filter((product) => {
    return product.title.toLowerCase().includes(inputText);
  });
  if (matchingProduct.length === 0) {
    productsContainer.innerHTML = `<p class="no-products-msg">No products found. Try another search.</p>`;
    return;
  }

  showProducts(matchingProduct);
});

searchInput.addEventListener("input", () => {
  const inputText = searchInput.value.toLowerCase();
  const matchingProduct = allProduct.filter((product) => {
    return product.title.toLowerCase().includes(inputText);
  });
  if (searchInput.value.trim() === "") {
    showProducts(allProduct);
    return;
  }
  showProducts(matchingProduct);
});
