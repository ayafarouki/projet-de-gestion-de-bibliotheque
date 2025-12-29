document.getElementById("login-form").addEventListener("submit", function(e) {
      e.preventDefault();

      const email = document.getElementById("e-mail").value;
      const password = document.getElementById("password").value;

      if (email === "ayafarouki321@gmail.com" && password === "1234") {
        window.location.href = "dashboard.html";
      } else {
        alert("Identifiants incorrects");
      }
    });