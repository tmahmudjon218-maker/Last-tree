document.addEventListener("DOMContentLoaded", () => {

const form = document.getElementById("contactForm");

form.addEventListener("submit", e => {
  e.preventDefault();

  const email = form.email.value.trim();
  const name = form.name.value.trim();

  if (name.length < 2) {
    alert("Please enter valid name.");
    return;
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    alert("Enter valid email.");
    return;
  }

  alert("Form submitted successfully.");
  form.reset();
});

});