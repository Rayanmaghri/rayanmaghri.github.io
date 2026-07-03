// Clicking a product card = quick "added to cart" feedback
document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('click', () => {
    const toast = document.getElementById('cartToast');
    const productName = card.querySelector('h3').textContent;
    toast.textContent = `${productName} added to cart ✓`;
    toast.classList.add('show');
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
  });
});
