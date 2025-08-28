const productPromo = document.querySelector('.product-promo');
const promoContent = document.querySelector('.promo-content');

const addStyle = function () {
  productPromo.classList.add('animate');
};
const removeStyle = function () {
  productPromo.classList.remove('animate');
};
promoContent.addEventListener('mouseover', addStyle);
promoContent.addEventListener('mouseout', removeStyle);
