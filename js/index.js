var emailinput = document.getElementById("emailinput");
var passwordinput = document.getElementById("passwordinput");
var pwrong = document.getElementById("pwrong");
var pincorrect = document.getElementById("pincorrect");
var logbtn = document.getElementById("logbtn");
var users = [];
if (localStorage.getItem("userscontainer") == null) {
  users = [];
} else {
  users = JSON.parse(localStorage.getItem("userscontainer"));
}

logbtn.addEventListener("click", function () {
  if (emailinput.value == `` || passwordinput.value == ``) {
    pwrong.classList.remove("d-none");
  } else {
    for (let i = 0; i < users.length; i++) {
      if (
        emailinput.value == users[i].email &&
        passwordinput.value == users[i].password
      ) {
        localStorage.setItem("username", users[i].name);
        window.open("home.html", "_self");
        pwrong.classList.add("d-none");
        pincorrect.classList.add("d-none");
      } else if (
        (emailinput.value == users[i].email &&
          passwordinput.value != users[i].password) ||
        (emailinput.value != users[i].email &&
          passwordinput.value == users[i].password)
      ) {
        pincorrect.classList.remove("d-none");
        pwrong.classList.add("d-none");
      } else {
        pincorrect.classList.remove("d-none");
        pwrong.classList.add("d-none");
      }
    }
  }
});
