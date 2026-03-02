const fisk = new URLSearchParams(window.location.search).get("fisk");
const endpoint = `https://kea-alt-del.dk/t7/api/products/${fisk}`;

const container = document.querySelector("#productContainer");

function getData() {
  fetch(endpoint)
    .then((res) => res.json())
    .then(showData);
}

function showData(json) {
  console.log(json);
  container.innerHTML = `
    <figure>
        <img 
            src="https://kea-alt-del.dk/t7/images/webp/640/1535.webp" 
            alt="Produktbillede" 
            class="productImage" 
        />
        <figcaption class="saleLabel"></figcaption>
    </figure>

    <section class="productDetails">
        <h1 class="productName">Unisex Logo Cap</h1>
        <p class="productType"><span class="bold">Type:</span> Caps</p>
        <p class="productCategory"><span class="bold">Category:</span> Accessories</p>
        <p class="productPrice"><span class="bold">Price:</span> 699,-</p>
        <p class="stock"><span class="bold">Stock:</span> 5</p>
    </section>

    <button class="buyButton">Køb nu</button>
    `;
}

getData();
