const fisk = new URLSearchParams(window.location.search).get("category");
console.log(fisk);

const endpoint = `https://kea-alt-del.dk/t7/api/products?category=${fisk}`;

console.log(endpoint);

/*Her henter vi vores online informationer fra*/

const container = document.querySelector(".products_in_list");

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
                
                <h3 class="price">${hverdata.articletype}</h3>

                <p class="gender">${hverdata.gender}</p>
                <p class="gender">${hverdata.usagetype}</p>


                <p class="price">DKK <span>${hverdata.price}</span>,-</p>

                 <div class="discounted">
                 <p class="discount">DKK <span>${hverdata.discount}</span>,-</p>
                 </div> 
            </a>
    </article>`;

    /*  `<h1 class="center_h1">
    <h1>${hverdata.subcategory}</h1>      
          </h1>`; */
  });
}

getData();

/* function showData(data) {
  console.log(data);
  data.forEach((hverdata) => {
    container.innerHTML += `
    <h1 class="center_h1">
    <h1>${hverdata.subcategory}</h1>      
          </h1>`;
  });
} */
