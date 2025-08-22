function validateForm() {
  const user = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value.trim();

  if (user === "admin" && pass === "1234") {
    alert("Login successful!");
    return true;
  } else {
    document.getElementById("error").textContent = "Invalid username or password.";
    return false;
  }
}