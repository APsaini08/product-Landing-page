const shoes = [
  ['Nike Air Huarache Premium', '$185', 'images/shoe1.png'],
  ['Nike Air Force 1 High', '$235', 'images/shoe2.png'],
  ['Nike Air Span II Premium', '$270', 'images/shoe3.png'],
  ['Nike Pegasus 41', '$160', 'images/shoe4.png'],
  ['Nike Air Max 90', '$150', 'images/shoe5.png'],
  ['Nike Vomero 17', '$170', 'images/shoe6.png'],
  ['Nike Dunk Low Retro', '$125', 'images/shoe7.png'],
  ['Nike Metcon 9', '$150', 'images/shoe8.png'],
  ['Nike Revolution 7', '$70', 'images/shoe9.png'],
  ['Nike InfinityRN 4', '$180', 'images/shoe10.png']
];

const productList = document.querySelector('#productList');
productList.innerHTML = shoes.map(([name, price, img]) => `
  <article class="product-card">
    <img src="${img}" alt="${name}" loading="lazy" onerror="this.src='https://placehold.co/220x160/0b2a5d/ffffff?text=Nike+Shoe'">
    <div class="product-info">
      <h3>${name}</h3>
      <div class="stars">★★★★★</div>
      <div class="price">${price}</div>
      <div class="colors">3 colors</div>
    </div>
    <button class="add-btn" aria-label="Add ${name}">+</button>
  </article>
`).join('');

document.querySelector('#menuBtn').addEventListener('click', () => {
  document.querySelector('#navMenu').classList.toggle('show');
});
