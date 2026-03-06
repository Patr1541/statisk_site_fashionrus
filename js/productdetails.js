const details = new URLSearchParams(window.location.search).get("details");
console.log(details);

const endpoint = `https://kea-alt-del.dk/t7/api/products/${details}`;

console.log(endpoint);

/*Her henter vi vores online informationer fra*/

const container = document.querySelector("#productDetails");

function getData() {
  fetch(endpoint)
    .then((res) => res.json())
    .then(showData);
}

function showData(product) {
  console.log(product);

  container.innerHTML = `
    <figure>
<img 
            src="https://kea-alt-del.dk/t7/images/webp/640/${product.id}.webp"
            alt="${product.productdisplayname}"
            class="productImage"
        />
        <figcaption class="saleLabel">
            ${product.discount ? `-${product.discount}%` : ""}
        </figcaption>
    </figure>

    <section class="productDetails">
        <h1 class="productName">${product.productdisplayname}</h1>
        <p class="productType"><span class="bold">Type:</span> ${product.articletype}</p>
        <p class="productCategory"><span class="bold">Category:</span> ${product.category}</p>
        <p class="productPrice"><span class="bold">Price:</span> ${product.price},-</p>
        <p class="stock"><span class="bold">Stock:</span> ${product.stock}</p>
    </section>

    <button class="buyButton">Køb nu</button>

        
    `;
}

getData();

/*
indefra FIGURE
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

    <button class="buyButton">Køb nu</button>*/
