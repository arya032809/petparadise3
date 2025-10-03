document.addEventListener("DOMContentLoaded", () => {
  // Toggle register/login forms
  function toggleForms() {
    const registerBox = document.getElementById('registerBox');
    const loginBox = document.getElementById('loginBox');
    registerBox.classList.toggle('hidden');
    loginBox.classList.toggle('hidden');
  }

  // Handle Registration
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const fullName = document.getElementById("regFullName").value.trim();
      const email = document.getElementById("regEmail").value.trim();
      const username = document.getElementById("regUsername").value.trim();
      const password = document.getElementById("regPassword").value.trim();
      const phone = document.getElementById("regPhone").value.trim();

      if (!fullName || !email || !username || !password || !phone) {
        alert("Please fill in all fields.");
        return;
      }

      // Load existing users or create new array
      let users = JSON.parse(localStorage.getItem("users")) || [];

      // Check if username or email already exists
      const userExists = users.some(
        (user) => user.username === username || user.email === email
      );

      if (userExists) {
        alert("Username or Email already exists. Try logging in.");
        return;
      }

      // Save new user
      users.push({ fullName, email, username, password, phone });
      localStorage.setItem("users", JSON.stringify(users));

      alert("Registration successful!");
      registerForm.reset();
      toggleForms(); // Show login form
    });
  }

document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.getElementById("registerForm");

  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Clear previous errors
    const oldErrors = registerForm.querySelectorAll('.error');
    oldErrors.forEach(el => el.remove());

    // Get form values
    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const phone = document.getElementById("phone").value.trim();
    const dob = document.getElementById("dob").value;
    const address = document.getElementById("address").value.trim();
    const permanentAddress = document.getElementById("permanentAddress").value.trim();
    const profilePic = document.getElementById("profilePic").files[0];

    let valid = true;

    // Validation helper
    function showError(input, message) {
      const error = document.createElement('div');
      error.className = 'error';
      error.textContent = message;
      input.parentNode.insertBefore(error, input.nextSibling);
      valid = false;
    }

    if (!fullName) showError(document.getElementById("fullName"), "Full Name is required.");
    if (!email || !/\S+@\S+\.\S+/.test(email)) showError(document.getElementById("email"), "Valid Email is required.");
    if (!username) showError(document.getElementById("username"), "Username is required.");
    if (!password) showError(document.getElementById("password"), "Password is required.");
    if (password !== confirmPassword) showError(document.getElementById("confirmPassword"), "Passwords do not match.");
    if (!phone || !/^\d{10,15}$/.test(phone)) showError(document.getElementById("phone"), "Valid Phone number is required.");
    if (!dob) showError(document.getElementById("dob"), "Date of Birth is required.");
    if (!address) showError(document.getElementById("address"), "Current Address is required.");
    if (!permanentAddress) showError(document.getElementById("permanentAddress"), "Permanent Address is required.");
    if (!profilePic) showError(document.getElementById("profilePic"), "Profile Picture is required.");
    else {
      // Check file type and size (max 2MB)
      const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
      if (!allowedTypes.includes(profilePic.type)) {
        showError(document.getElementById("profilePic"), "Only JPG, PNG, GIF files allowed.");
      }
      if (profilePic.size > 2 * 1024 * 1024) {
        showError(document.getElementById("profilePic"), "File size must be less than 2MB.");
      }
    }

    if (!valid) return;

    // Load existing users or create new array
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if username or email already exists
    const userExists = users.some(
      (user) => user.username === username || user.email === email
    );

    if (userExists) {
      alert("Username or Email already exists. Try logging in.");
      return;
    }

    // Convert profile picture to base64 string for storage (optional)
    const reader = new FileReader();
    reader.onload = function () {
      const profilePicBase64 = reader.result;

      // Save new user
      users.push({
        fullName,
        email,
        username,
        password,
        phone,
        dob,
        address,
        permanentAddress,
        profilePic: profilePicBase64,
      });

      localStorage.setItem("users", JSON.stringify(users));
      alert("Registration successful!");
      registerForm.reset();
    };

    reader.readAsDataURL(profilePic);
  });
});


  // Handle Login
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const loginID = document.getElementById("loginID").value.trim();
      const password = document.getElementById("loginPassword").value.trim();

      let users = JSON.parse(localStorage.getItem("users")) || [];

      const foundUser = users.find(
        (user) =>
          (user.username === loginID || user.email === loginID) &&
          user.password === password
      );

      if (foundUser) {
        alert(`Welcome back, ${foundUser.fullName}!`);
        // Optionally store session info
        localStorage.setItem("currentUser", JSON.stringify(foundUser));
        // Redirect to dashboard/home
        // window.location.href = "dashboard.html";
      } else {
        alert("Invalid login credentials.");
      }
    });
  }

  // Expose toggleForms globally if needed
  window.toggleForms = toggleForms;
});

document.addEventListener("DOMContentLoaded", () => {
  const greetingDiv = document.getElementById("header-greeting");

  function updateGreeting() {
    const now = new Date();
    const hour = now.getHours();
    const minute = now.getMinutes();
    const second = now.getSeconds();

    let greeting = "";

    if (hour < 12) {
      greeting = "🌅 Good Morning";
    } else if (hour < 18) {
      greeting = "☀️ Good Afternoon";
    } else {
      greeting = "🌙 Good Evening";
    }

    // Format time as HH:MM:SS
    const formattedTime = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:${String(second).padStart(2, '0')}`;

    greetingDiv.innerHTML = `<p class="header-greeting">${greeting}! Current time: ${formattedTime}</p>`;
  }

  updateGreeting();
  setInterval(updateGreeting, 1000);
});
