export async function getProducts() {
  try {
    const response = await fetch("https://dummyjson.com/products/");
    if (!response.ok) {
      throw new Error("product data fetching failed");
    }
    const data = await response.json();
    return data.products;
  } catch (error) {
    console.log(error.message);
  }
}
