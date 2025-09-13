document.querySelectorAll('.bogo-box').forEach(box => {
  box.addEventListener('click', function (e) {
    // Prevent expanding when clicking inside a select or input
    if (e.target.tagName === 'SELECT' || e.target.tagName === 'OPTION') return;
    document.querySelectorAll('.bogo-box').forEach(b => b.classList.remove('expanded'));
    this.classList.add('expanded');
    this.querySelector('input[type="radio"]').checked = true;
  });
});

// Toast functionality
const addToCartBtn = document.getElementById('add-to-cart-btn');
const toast = document.getElementById('toast');

// Show toast when Add to Cart button is clicked
addToCartBtn.addEventListener('click', function() {
  toast.classList.add('show');
  
  // Auto hide toast after 3 seconds
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
});