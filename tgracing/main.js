// TG Racing – Main JS

// Cart count (local state demo)
let cartCount = 0;
const cartCountEl = document.querySelector('.cart-count');

document.querySelectorAll('.product-card').forEach(card => {
  const addBtn = document.createElement('button');
  addBtn.className = 'add-to-cart-btn';
  addBtn.textContent = 'Add to cart';
  addBtn.addEventListener('click', () => {
    cartCount++;
    if (cartCountEl) cartCountEl.textContent = cartCount;
    addBtn.textContent = 'Added!';
    setTimeout(() => { addBtn.textContent = 'Add to cart'; }, 1200);
  });
  card.querySelector('.product-info').appendChild(addBtn);
});

// Mobile nav toggle
const header = document.querySelector('.header-inner');
const mobileMenuBtn = document.createElement('button');
mobileMenuBtn.className = 'icon-btn mobile-menu-btn';
mobileMenuBtn.setAttribute('aria-label', 'Menu');
mobileMenuBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`;

const navLeft = document.querySelector('.nav-left');

if (navLeft && header) {
  header.insertBefore(mobileMenuBtn, header.firstChild);

  const mobileNav = document.createElement('nav');
  mobileNav.className = 'mobile-nav';
  mobileNav.innerHTML = navLeft.innerHTML;
  document.body.appendChild(mobileNav);

  mobileMenuBtn.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', open);
  });

  document.addEventListener('click', e => {
    if (!header.contains(e.target) && !mobileNav.contains(e.target)) {
      mobileNav.classList.remove('open');
    }
  });
}
