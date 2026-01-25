// EmailJS Init (replace with your own keys)
(function () {
    emailjs.init("YOUR_PUBLIC_KEY");
})();

// Registration
document.getElementById("registerForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let user = {
        name: regName.value,
        email: regEmail.value,
        password: regPassword.value
    };

    localStorage.setItem("user", JSON.stringify(user));
    document.getElementById("regMsg").innerText = "Registration successful!";
    this.reset();
});

// Booking + Email
document.getElementById("bookingForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let booking = {
        name: custName.value,
        email: custEmail.value,
        service: serviceType.value,
        date: serviceDate.value,
        address: address.value
    };

    // Send email
    emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
        customer_name: booking.name,
        customer_email: booking.email,
        service_type: booking.service,
        service_date: booking.date,
        customer_address: booking.address
    }).then(
        function () {
            document.getElementById("bookMsg").innerText =
                "Booking confirmed! Email sent successfully.";
        },
        function (error) {
            document.getElementById("bookMsg").innerText =
                "Booking saved, but email failed.";
        }
    );

    this.reset();
});
