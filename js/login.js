function login() {
  const userName = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (userName == "admin" && password == "admin123") {
    document.getElementById("my_modal_2").showModal();
    // got timer from AI , just a personal implemantation
    setTimeout(function () {
    window.location.href = "dashboard.html";
    }, 1000);

  } else if (userName.length=="0" || password.length=="0") {
    alert("Input your username and password")
  }
  
  else {
    alert("Invalid username or password");
  }
}