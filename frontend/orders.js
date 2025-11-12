const API_URL = 'http://localhost:5000/api';

async function loadOrders() {
  const token = localStorage.getItem('token');
  
  if (!token) {
    document.getElementById('orders-list').innerHTML = '<p>Please <a href="auth.html">login</a> to view your orders.</p>';
    return;
  }

  try {
    const res = await fetch(`${API_URL}/orders`, {
      headers: { 'x-auth-token': token }
    });
    
    const orders = await res.json();
    const container = document.getElementById('orders-list');
    
    if (orders.length === 0) {
      container.innerHTML = '<p>No orders yet. <a href="index.html">Start shopping!</a></p>';
      return;
    }

    container.innerHTML = orders.map(order => {
      const date = new Date(order.createdAt).toLocaleDateString();
      return `
        <div class="order-card">
          <h3>Order #${order._id.substring(0, 8)}</h3>
          <p>Date: ${date}</p>
          <span class="status status-${order.status}">${order.status.toUpperCase()}</span>
          
          <div class="order-items">
            <h4>Items:</h4>
            ${order.items.map(item => `
              <div class="order-item">
                <p><strong>${item.name}</strong> - Quantity: ${item.quantity} × $${item.price}</p>
              </div>
            `).join('')}
          </div>
          
          <p class="order-total">Total: $${order.total.toFixed(2)}</p>
        </div>
      `;
    }).join('');
  } catch (err) {
    console.error('Error loading orders:', err);
    document.getElementById('orders-list').innerHTML = '<p>Error loading orders.</p>';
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
loadOrders();