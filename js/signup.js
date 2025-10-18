var username = document.getElementById("nameinput");
var useremail = document.getElementById("emailinput");
var userpassword = document.getElementById("passwordinput");
var signupbtn = document.getElementById("signupbtn");
var pwrong = document.getElementById("pwrong");
var psuccces = document.getElementById("psuccces");
var emailwrong = document.getElementById("emailwrong");
var usersarray = [];
if (localStorage.getItem("userscontainer") == null) {
  usersarray = [];
} else {
  usersarray = JSON.parse(localStorage.getItem("userscontainer"));
}
signupbtn.addEventListener("click", function () {
  if (
    username.value == "" ||
    useremail.value == "" ||
    userpassword.value == ""
  ) {
    pwrong.classList.remove("d-none");
    emailwrong.classList.add("d-none");
    psuccces.classList.add("d-none");
  } else {
    var emailexist = false;
    for (let i = 0; i < usersarray.length; i++) {
      if (usersarray[i].email == useremail.value) {
        emailexist = true;
        break;
      }
    }
    if (emailexist) {
      psuccces.classList.add("d-none");
      pwrong.classList.add("d-none");
      emailwrong.classList.remove("d-none");
    } else {
      var usersdata = {
        name: username.value,
        email: useremail.value,
        password: userpassword.value,
      };
      usersarray.push(usersdata);
      localStorage.setItem("userscontainer", JSON.stringify(usersarray));
      pwrong.classList.add("d-none");
      psuccces.classList.remove("d-none");
      emailwrong.classList.add("d-none");
    }
  }
});
