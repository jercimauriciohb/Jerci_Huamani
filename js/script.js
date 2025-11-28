
// BOOKING FORM VALIDATION

document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault(); // Prevent the form from submitting automatically

    // Get values from the form fields
    const name = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const date = document.getElementById("date").value;
    const service = document.getElementById("service").value;

    // Check required fields
    if (name === "" || email === "" || phone === "" || date === "" || service === "") {
        alert("Please fill in all required fields.");
        return;
    }

    // Email validation
    if (!email.includes("@")) {
        alert("Please enter a valid email address.");
        return;
    }

    // Phone validation 
    if (!/^\d{8,15}$/.test(phone.replace(/\D/g,''))) {
        alert("Please enter a valid phone number (8-15 digits).");
        return;
    }

    // Validations pass
    alert("✅ Booking successful! We will contact you shortly.");
    this.reset(); // Clear the form
});