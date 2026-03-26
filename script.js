function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function signUp() {
  const email = document.getElementById("signup-email").value.trim();
  const password = document.getElementById("signup-password").value;
  const confirmPassword = document.getElementById("signup-confirm").value;

  let valid = true;

  // Reset errors
  document.getElementById("signup-email-error").textContent = "";
  document.getElementById("signup-password-error").textContent = "";
  document.getElementById("signup-confirm-error").textContent = "";

  // Email validation
  if (!validateEmail(email)) {
    document.getElementById("signup-email-error").textContent =
      "Invalid email format.";
    valid = false;
  }

  // Password strength check
  if (password.length < 6) {
    document.getElementById("signup-password-error").textContent =
      "Password must be at least 6 characters.";
    valid = false;
  }

  // Confirm password check
  if (password !== confirmPassword) {
    document.getElementById("signup-confirm-error").textContent =
      "Passwords do not match.";
    valid = false;
  }

  if (valid) {
    // Save to localStorage (for demo only)
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);
    alert("Sign Up successful! Please sign in.");
    
    document.getElementById("signup-container").display = "signin-container";
    // document.getElementById("signin-container").style.display = "block";
  }
}

function signIn() {
  const email = document.getElementById("signin-email").value.trim();
  const password = document.getElementById("signin-password").value;

  // Reset errors
  document.getElementById("signin-email-error").textContent = "";
  document.getElementById("signin-password-error").textContent = "";

  const storedEmail = localStorage.getItem("userEmail");
  const storedPassword = localStorage.getItem("userPassword");

  if (email === storedEmail && password === storedPassword) {
    alert("Sign In successful!");
  } else {
    document.getElementById("signin-password-error").textContent =
      "Invalid email or password.";
  }
}
