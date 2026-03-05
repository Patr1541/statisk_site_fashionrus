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
  data.forEach((hverdata) => {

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

}

/**/


/*Her henter vi vores online informationer fra*/

function getData() {
  fetch(endpoint)
    .then((respons) => respons.json())
    .then(showData);
}

function showData(data) {
  console.log(data);
  data.forEach((hverdata) => {
    container.innerHTML += `
    <article class="img_box">
            <a href="product.html">
              <h2>${hverdata.productdisplayname}</h2>
                <h2 class="brand">${hverdata.brandname}</h2>

                <img src="https://kea-alt-del.dk/t7/images/webp/640/${hverdata.id}.webp" alt="" />
               
    </article>`;

    /*  `<h1 class="center_h1">
    <h1>${hverdata.subcategory}</h1>      
          </h1>`; */
  });
}

getData();