document.addEventListener("DOMContentLoaded", () => {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const ageInput = document.getElementById("age");
  const phoneInput = document.getElementById("phone");
  const passwordInput = document.getElementById("password");
  const msg = document.getElementById("msg");

  // name (ugu badnaan 11)
  nameInput.addEventListener("input", () => {
    nameInput.style.border =
      nameInput.value.length > 0 && nameInput.value.length <= 11
        ? "2px solid green"
        : "2px solid red";
  });

  // email
  emailInput.addEventListener("input", () => {
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/;
    emailInput.style.border = emailPattern.test(emailInput.value)
      ? "2px solid green"
      : "2px solid red";
  });

  // phone 25261***
  phoneInput.addEventListener("input", () => {
    const phonePattern = /^25261\d{7}$/;
    phoneInput.style.border = phonePattern.test(phoneInput.value)
      ? "2px solid green"
      : "2px solid red";
  });

  // password >= 8
  passwordInput.addEventListener("input", () => {
    passwordInput.style.border =
      passwordInput.value.length >= 8
        ? "2px solid green"
        : "2px solid red";
  });
});

// show / hide password
function togglePassword() {
  const pass = document.getElementById("password");
  pass.type = pass.type === "password" ? "text" : "password";
}

// login
function login() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const age = document.getElementById("age").value;
  const phone = document.getElementById("phone").value;
  const password = document.getElementById("password").value;
  const msg = document.getElementById("msg");

  if (
    name.length > 0 &&
    name.length <= 11 &&
    /^[^ ]+@[^ ]+\.[a-z]{2,}$/.test(email) &&
    age >= 18 &&
    /^25261\d{7}$/.test(phone) &&
    password.length >= 8
  ) {
    document.getElementById("loginsection").style.display = "none";
    document.getElementById("site").style.display = "block";
  } else {
    msg.innerText = "❌ Fadlan hubi xogta aad gelisay";
    msg.style.color = "red";
  }
}

// logout
function logout() {
  document.getElementById("site").style.display = "none";
  document.getElementById("loginsection").style.display = "flex";
}

// contact
function sendmsg() {
  document.getElementById("Contactmsg").innerText =
    "✅ Fariinta waa la helay, mahadsanid";
}