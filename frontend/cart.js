const API_URL = 'http://localhost:5000/api';

async function loadCart() {
  const token = localStorage.getItem('token');
  
  if (!token) {
    document.getElementById('cart-items').innerHTML = '<p>Please <a href="auth.html">login</a> to view your cart.</p>';
    return;
  }

  try {
    const res = await fetch(`${API_URL}/cart`, {
      headers: { 'x-auth-token': token }
    });
    
    const cart = await res.json();
    const container = document.getElementById('cart-items');
    
    if (cart.length === 0) {
      container.innerHTML = '<p>Your cart is empty. <a href="index.html">Continue shopping</a></p>';
      document.getElementById('cart-total').style.display = 'none';
      document.querySelector('.btn-primary').style.display = 'none';
      return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    container.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-info">
          <h3>${item.name}</h3>
          <p>Quantity: ${item.quantity} × $${item.price} = $${(item.price * item.quantity).toFixed(2)}</p>
        </div>
        <button class="btn btn-danger" onclick="removeFromCart('${item.productId}')">Remove</button>
      </div>
    `).join('');

    document.getElementById('cart-total').innerHTML = `Total: $${total.toFixed(2)}`;
  } catch (err) {
    console.error('Error loading cart:', err);
    document.getElementById('cart-items').innerHTML = '<p>Error loading cart.</p>';
  }
}

async function removeFromCart(productId) {
  const token = localStorage.getItem('token');
  
  try {
    await fetch(`${API_URL}/cart/remove/${productId}`, {
      method: 'DELETE',
      headers: { 'x-auth-token': token }
    });
    loadCart();
  } catch (err) {
    console.error('Error removing item:', err);
  }
}

async function checkout() {
  const token = localStorage.getItem('token');
  
  try {
    const cartRes = await fetch(`${API_URL}/cart`, {
      headers: { 'x-auth-token': token }
    });
    const cart = await cartRes.json();
    
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const orderRes = await fetch(`${API_URL}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-auth-token': token
      },
      body: JSON.stringify({ items: cart, total })
    });

    if (orderRes.ok) {
      await fetch(`${API_URL}/cart/clear`, {
        method: 'DELETE',
        headers: { 'x-auth-token': token }
      });
      
      alert('Order placed successfully!');
      window.location.href = 'orders.html';
    }
  } catch (err) {
    console.error('Error during checkout:', err);
    alert('Error placing order');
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
loadCart();