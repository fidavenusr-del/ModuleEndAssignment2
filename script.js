document.addEventListener('DOMContentLoaded', function () {
  const form = document.querySelector('.needs-validation');

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      event.stopPropagation();

      const password = document.getElementById('password');
      const confirmPassword = document.getElementById('confirmPassword');

      if (password.value !== confirmPassword.value) {
        confirmPassword.setCustomValidity('Passwords do not match');
      } else {
        confirmPassword.setCustomValidity('');
      }

      form.classList.add('was-validated');

      if (form.checkValidity()) {
        alert('🎉 Sign Up Successful!');
        form.reset();
        form.classList.remove('was-validated');
      }

    }, false);
  });