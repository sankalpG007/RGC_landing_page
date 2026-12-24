const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwkfH57nSM8ZBuCDCQKB8cv1z32GVS0hgnzhYHKrqDflHEVviRd1ZsyBjqmdESG9bqaEA/exec";

(function () {
  const form = document.getElementById("leadForm");
  const submitBtn = document.getElementById("submitBtn");
  const btnText = submitBtn.querySelector(".btn-text");
  const thankYouMessage = document.getElementById("thankYouMessage");
  const formError = document.getElementById("formError");

  const nameInput = document.getElementById("name");
  const contactInput = document.getElementById("contact_no");
  const emailInput = document.getElementById("email");

  const nameError = document.getElementById("nameError");
  const contactError = document.getElementById("contactError");
  const emailError = document.getElementById("emailError");

  const sourceInput = document.getElementById("source");
  const pageUrlInput = document.getElementById("page_url");
  const timestampInput = document.getElementById("timestamp");

  // Set footer year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /**
   * Normalize ?source= or ?utm_source= to clean labels:
   * YouTube, Instagram, LinkedIn, Facebook, or Direct
   */
  function detectSource() {
    const params = new URLSearchParams(window.location.search);
    const rawSource = (params.get("source") || params.get("utm_source") || "").trim().toLowerCase();

    const sourceMap = {
      youtube: "YouTube",
      yt: "YouTube",
      instagram: "Instagram",
      ig: "Instagram",
      linkedin: "LinkedIn",
      li: "LinkedIn",
      facebook: "Facebook",
      fb: "Facebook",
    };

    return sourceMap[rawSource] || "Direct";
  }

  /**
   * Format current timestamp in ISO + IST
   */
  function getFormattedTimestamp() {
    const now = new Date();
    const istTime = now.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
    return `${istTime} IST (${now.toISOString()})`;
  }

  // Populate hidden tracking fields on load
  sourceInput.value = detectSource();
  pageUrlInput.value = window.location.href;
  timestampInput.value = getFormattedTimestamp();

  function setError(input, errorEl, message) {
    input.classList.add("input-error");
    errorEl.textContent = message;
  }

  function clearError(input, errorEl) {
    input.classList.remove("input-error");
    errorEl.textContent = "";
  }

  function validateName() {
    const value = nameInput.value.trim();
    if (!value) {
      setError(nameInput, nameError, "Please enter your full name.");
      return false;
    }
    if (value.length < 2) {
      setError(nameInput, nameError, "Name must be at least 2 characters.");
      return false;
    }
    clearError(nameInput, nameError);
    return true;
  }

  function validateContact() {
    const raw = contactInput.value.trim();
    const cleaned = raw.replace(/[\s\-().]/g, "");

    // 10-digit Indian mobile (6-9 start) or international format (+ followed by 8-15 digits)
    const indianMobileRegex = /^(?:\+?91)?[6-9]\d{9}$/;
    const internationalRegex = /^\+[1-9]\d{7,14}$/;

    if (!raw) {
      setError(contactInput, contactError, "Please enter your contact number.");
      return false;
    }
    if (!indianMobileRegex.test(cleaned) && !internationalRegex.test(cleaned)) {
      setError(
        contactInput,
        contactError,
        "Enter a valid 10-digit Indian mobile or international number (e.g., +91 9876543210)."
      );
      return false;
    }
    clearError(contactInput, contactError);
    return true;
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!value) {
      setError(emailInput, emailError, "Please enter your email ID.");
      return false;
    }
    if (!emailRegex.test(value)) {
      setError(emailInput, emailError, "Please enter a valid email address.");
      return false;
    }
    clearError(emailInput, emailError);
    return true;
  }

  // Live inline validation on blur/input
  nameInput.addEventListener("blur", validateName);
  contactInput.addEventListener("blur", validateContact);
  emailInput.addEventListener("blur", validateEmail);

  nameInput.addEventListener("input", () => {
    if (nameInput.classList.contains("input-error")) validateName();
  });
  contactInput.addEventListener("input", () => {
    if (contactInput.classList.contains("input-error")) validateContact();
  });
  emailInput.addEventListener("input", () => {
    if (emailInput.classList.contains("input-error")) validateEmail();
  });

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    formError.hidden = true;
    formError.textContent = "";

    const isNameValid = validateName();
    const isContactValid = validateContact();
    const isEmailValid = validateEmail();

    if (!isNameValid || !isContactValid || !isEmailValid) {
      return;
    }

    if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL === "YOUR_WEB_APP_URL_HERE") {
      formError.textContent =
        "Google Sheets is not connected yet. Please paste your deployed Google Apps Script Web App URL into GOOGLE_SCRIPT_URL in script.js.";
      formError.hidden = false;
      return;
    }

    // Refresh timestamp right before submission
    timestampInput.value = getFormattedTimestamp();

    const payloadObj = {
      timestamp: timestampInput.value,
      name: nameInput.value.trim(),
      contact_no: contactInput.value.trim(),
      email: emailInput.value.trim(),
      source: sourceInput.value,
      page_url: pageUrlInput.value,
    };

    console.log("Submitting lead payload:", payloadObj);

    const payload = new URLSearchParams(payloadObj);

    submitBtn.disabled = true;
    submitBtn.classList.add("loading");
    btnText.textContent = "Submitting...";

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: payload.toString(),
      });

      form.hidden = true;
      thankYouMessage.hidden = false;
    } catch (error) {
      console.error("Submission error:", error);
      formError.textContent = "Something went wrong. Please try again in a moment.";
      formError.hidden = false;
      submitBtn.disabled = false;
      submitBtn.classList.remove("loading");
      btnText.textContent = "Claim Your Access";
    }
  });
})();
