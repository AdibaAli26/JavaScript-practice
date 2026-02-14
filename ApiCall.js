async function getProducts() {
    let response = await fetch("http://localhost:8089/products");
    let data = await response.json();
    console.log(data);
}

getProducts();
