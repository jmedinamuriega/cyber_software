// REGISTER
function registerUser() {
  const email = document.getElementById("reg-email").value;
  const password = document.getElementById("reg-password").value;
  const phone = document.getElementById("reg-phone").value;
  const address = document.getElementById("reg-address").value;

  fetch("/api/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, phone, address })
  })
    .then(res => res.json())
    .then(data => showMessage("🎉 Usuario registrado y guardado en JSON"))
    .catch(err => showMessage("Error registrando usuario"));
}

// LOGIN
function loginUser() {
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  fetch("/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  })
    .then(res => res.json())
    .then(data => showMessage(data.message))
    .catch(err => showMessage("❌ Email o contraseña incorrectos"));
}

function showMessage(msg) {
  document.getElementById("auth-message").innerText = msg;
}
