// script.js

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("staffForm");
  const sections = document.querySelectorAll(".form-section");
  const nextBtn = document.getElementById("nextBtn");
  const prevBtn = document.getElementById("prevBtn");
  const submitBtn = document.getElementById("submitBtn");
  const termsCheckbox = document.getElementById("terms");
  
  let currentSection = 0;

  // Show only the first section initially
  showSection(currentSection);

  nextBtn.addEventListener("click", () => {
    if (validateSection(currentSection)) {
      currentSection++;
      showSection(currentSection);
    }
  });

  prevBtn.addEventListener("click", () => {
    currentSection--;
    showSection(currentSection);
  });

  function showSection(index) {
    sections.forEach((sec, i) => {
      sec.style.display = i === index ? "block" : "none";
    });

    // Buttons control
    prevBtn.style.display = index === 0 ? "none" : "inline-block";
    nextBtn.style.display = index === sections.length - 1 ? "none" : "inline-block";
    submitBtn.style.display = index === sections.length - 1 ? "inline-block" : "none";
  }

  function validateSection(index) {
    const inputs = sections[index].querySelectorAll("input, textarea");
    for (let input of inputs) {
      if (!input.value.trim()) {
        alert("Please complete all fields in this section before proceeding.");
        return false;
      }
    }
    return true;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (!termsCheckbox.checked) {
      alert("You must accept the terms before submitting.");
      return;
    }

    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    try {
      const response = await fetch("submit.js", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      alert(result.message);
      form.reset();
      currentSection = 0;
      showSection(currentSection);
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("An error occurred while submitting the form.");
    }
  });
});
