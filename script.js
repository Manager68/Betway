const form = document.getElementById("request-form");
const statusEl = document.getElementById("status");
const button = document.getElementById("submit-btn");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  statusEl.textContent = "";
  button.disabled = true;
  button.textContent = "Sending…";

  const payload = {
    name: form.name.value.trim(),
    phone: "+254" + form.phone.value.trim().replace(/^0/, ""),
    package: form.package.value,
    consent: document.getElementById("consent").checked
  };

  try {
    const response = await fetch("/api/request", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Unable to send request.");
    statusEl.textContent = "Request sent. Thank you!";
    form.reset();
  } catch (error) {
    statusEl.textContent = "The form service is not connected yet. Please use the Telegram bot link below.";
    statusEl.style.color = "#9b3b25";
  } finally {
    button.disabled = false;
    button.textContent = "Submit request";
  }
});
