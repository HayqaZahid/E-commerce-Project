const API_URL = 'http://localhost:5000/api';
let isLogin = true;

document.getElementById('auth-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const name = document.getElementById('name').value;

  const endpoint = isLogin ? '/auth/login' : '/auth/register';
  const body = isLogin ? { email, password } : { name, email, password };

  try {
    const res = await fetch(`${API_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    const data = await res.json();
    
    if (res.ok) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      alert('Yass ' + (isLogin ? 'Login' : 'Registration') + ' successful!');
      window.location.href = 'index.html';
    } else {
      alert('No way ' + (data.msg || 'Error occurred'));
    }
  } catch (err) {
    console.error('Error:', err);
    alert('Error: ' + err.message);
  }
});

function toggleAuth() {
  isLogin = !isLogin;
  document.getElementById('auth-title').textContent = isLogin ? 'Login' : 'Register';
  document.getElementById('name').style.display = isLogin ? 'none' : 'block';
  document.querySelector('#auth-form button').textContent = isLogin ? 'Login' : 'Register';
  document.getElementById('toggle-auth').innerHTML = isLogin 
    ? `Don't have an account? <a href="#" onclick="toggleAuth(); return false;">Register</a>`
    : `Already have an account? <a href="#" onclick="toggleAuth(); return false;">Login</a>`;
}