const loginForm = document.querySelector(".login-form");

loginForm.addEventListener("submit", event => {
  event.preventDefault();

  const formData = new FormData(loginForm);
  const formValues = {};

  formData.forEach((value, name) => {
    formValues[name] = value.trim();
  });

  if (Object.values(formValues).some(value => value === "")) {
    alert("All form fields must be filled in");
    return;
  }

  console.log(formValues);

  loginForm.reset();
});

