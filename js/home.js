var welcomemsg = document.getElementById("welcomemsg");
var logoutbtn = document.getElementById("logoutbtn");
var uname = localStorage.getItem("username");
welcomemsg.append(uname);
logoutbtn.addEventListener("click", function () {
  window.location.href = "index.html";
});
