const API_URL = 'http://localhost:5000/api';
const params = new URLSearchParams(window.location.search);
const productId = params.get('id');

async function loadProduct() {
  try {
    const res = await fetch(`${API_URL}/products/${productId}`);
    const product = await res.json();
    
    document.getElementById('product-detail').innerHTML = `
      <div class="product-detail-container">
        <div>
          <img src="${product.image || 'https://via.placeholder.com/400'}" class="product-image" alt="${product.name}">
        </div>
        <div>
          <h1>${product.name}</h1>
          <p class="price">$${product.price}</p>
          <p style="color: #666; line-height: 1.6; margin: 1rem 0;">${product.description || 'No description available'}</p>
          <p style="margin: 1rem 0;"><strong>Stock:</strong> ${product.stock} available</p>
          <p style="margin: 1rem 0;"><strong>Category:</strong> ${product.category || 'General'}</p>
          <button class="btn btn-primary" onclick="addToCart('${product._id}', '${product.name}', ${product.price})">Add to Cart</button>
          <button class="btn" onclick="window.location.href='index.html'" style="margin-left: 1rem;">Back to Products</button>
        </div>
      </div>
    `;
  } catch (err) {
    console.error('Error loading product:', err);
    document.getElementById('product-detail').innerHTML = '<p>Error loading product details.</p>';
  }
}

async function addToCart(productId, name, price) {
  const token = localStorage.getItem('token');
  
  if (!token) {
    alert('Please login first!');
    window.location.href = 'auth.html';
    return;
  }

  try {
    const res = await fetch(`${API_URL}/cart/add`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-auth-token': token
      },
      body: JSON.stringify({ productId, quantity: 1, price, name })
    });
    
    if (res.ok) {
      alert('Added to cart!');
    } else {
      alert(' Failed to add to cart');
    }
  } catch (err) {
    console.error('Error adding to cart:', err);
    alert('Error adding to cart');
  }
}

function updateNav() {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const userInfo = document.getElementById('user-info');
  
  if (user) {
    userInfo.innerHTML = `<span>Hello, ${user.name}</span> | <a href="#" onclick="logout()">Logout</a>`;
  } else {
    userInfo.innerHTML = `<a href="auth.html">Login</a>`;
  }
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = 'index.html';
}

updateNav();
loadProduct();