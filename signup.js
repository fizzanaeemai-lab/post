// function signupAlert(){
//   alert("Sign Up Successfully");
//   window.location.href="login.html";
// }
//   // function signupAlert() {
//   //   let name = document.getElementById("name").value.trim();
//   //   let password = document.getElementById("password").value.trim();
//   //   let email = document.getElementById("email").value.trim();

//   //   if (name === "" || password === "" || email === "") {
//   //     alert("Please fill all fields!");
//   //     return false; // stop form
//   //   }

//   //   alert("Sign Up Successfully 🎉");
//   //   window.location.href = "login.html";

//   //   return false;
//   // }

function signup() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!name || !email || !password) {
        alert("Please fill all fields!");
        return;
    }

    // Simple password validation
    if (password.length < 8 || password.length > 20) {
        alert("Password must be 8-20 characters long!");
        return;
    }

    alert("Sign Up Successfully!");
    window.location.href = "login.html";
}

