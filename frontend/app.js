const API_URL = 'http://localhost:5000/api';

async function loadProducts() {
  try {
    const res = await fetch(`${API_URL}/products`);
    const products = await res.json();
    
    const grid = document.getElementById('products');
    
    if (products.length === 0) {
      grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #7f8c8d; font-size: 1.2rem;">No products available yet. Check back soon! 🛍️</p>';
      return;
    }
    
    grid.innerHTML = products.map(p => `
      <div class="product-card" onclick="window.location.href='product.html?id=${p._id}'">
        <img src="${p.image || 'https://via.placeholder.com/300x250'}" alt="${p.name}">
        <div class="product-card-content">
          <h3>${p.name}</h3>
          <span class="price">$${p.price}</span>
          <p>${p.description ? (p.description.length > 80 ? p.description.substring(0, 80) + '...' : p.description) : 'No description available'}</p>
          <button class="btn" onclick="event.stopPropagation(); window.location.href='product.html?id=${p._id}'">View Details</button>
        </div>
      </div>
    `).join('');
  } catch (err) {
    console.error('Error loading products:', err);
    document.getElementById('products').innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #e74c3c;">⚠️ Error loading products. Make sure backend is running!</p>';
  }
}

function updateNav() {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const userInfo = document.getElementById('user-info');
  
  if (user) {
    userInfo.innerHTML = `<span style="margin-right: 1rem;">Hello, ${user.name}!</span> | <a href="#" onclick="logout()" style="color: white; text-decoration: none;">Logout</a>`;
  } else {
    userInfo.innerHTML = `<a href="auth.html" style="background: rgba(255,255,255,0.2); padding: 0.5rem 1rem; border-radius: 5px;">Login</a>`;
  }
}

function logout() {
  if (confirm('Are you sure you want to logout?')) {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'index.html';
  }
}

// Initialize
updateNav();
loadProducts();