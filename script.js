$(document).ready(function () {

  $("#login").on("submit", function (e) {
    e.preventDefault();

    let valid = true;
    const email = $("#email");
    const password = $("#password");

    email.removeClass("error");
    password.removeClass("error");

    if (!email.val().includes("@")) {
      email.addClass("error");
      valid = false;
    }

    if (password.val().length < 6) {
      password.addClass("error");
      valid = false;
    }

    if (valid) {
      Swal.fire({
            title: 'Success!',
            text: 'Welcome User!',
            icon: 'success',
            confirmButtonText: 'Cool'
          })
    } else {
      Swal.fire({
            title: 'Invalid!',
            text: 'Email Or Password Required!',
            icon: 'invalid',
            confirmButtonText: 'Retry'
          })
    }
  });

});
