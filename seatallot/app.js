document.getElementById("loginBtn").addEventListener("click", function () {
    const email = document.getElementById("adminEmail").value;
    const password = document.getElementById("adminPassword").value;

    auth.signInWithEmailAndPassword(email, password)
        .then(() => {
            window.location.href = "dashboard.html";
        })
        .catch(err => {
            alert("Login Failed: " + err.message);
        });
});
