const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

const form = document.getElementById("waitlist-form");
const messageEl = document.getElementById("form-message");

if (form && messageEl) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const emailValue = String(formData.get("email") || "").trim();
    const emailLooksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue);

    messageEl.className = "form-message";
    if (!emailLooksValid) {
      messageEl.textContent = "Enter a valid email address.";
      messageEl.classList.add("error");
      return;
    }

    const submitButton = form.querySelector("button[type='submit']");
    if (submitButton instanceof HTMLButtonElement) {
      submitButton.disabled = true;
    }

    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      form.reset();
      messageEl.textContent = "Thanks! You are on the waitlist.";
      messageEl.classList.add("success");
    } catch (_error) {
      messageEl.textContent = "Could not submit right now. Please try again.";
      messageEl.classList.add("error");
    } finally {
      if (submitButton instanceof HTMLButtonElement) {
        submitButton.disabled = false;
      }
    }
  });
}
