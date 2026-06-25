function welcome() {
    alert("Welcome to Moon Cafe");
}

function validateForm() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let guests = document.getElementById("guests").value;

    if (name == "") {
        alert("Enter name");
        return false;
    }

    if (email == "") {
        alert("Enter email");
        return false;
    }

    if (!email.includes("@")) {
        alert("Invalid email");
        return false;
    }

    if (guests <= 0) {
        alert("Enter valid number of guests");
        return false;
    }

    alert("Table booked successfully");
    return true;
}