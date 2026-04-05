// Initialize EmailJS
(function () {
    emailjs.init("GhSb8w3Iv6raK_zdO");
})();

// Handle Form Submit
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contact-form");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        emailjs.sendForm("service_v01r8wr", "template_7sovb1u", this)
            .then(function () {
                alert("Message sent successfully! I will contact you soon.");
                form.reset();
            }, function (error) {
                alert("Failed to send message.");
                console.log(error);
            });
    });
}); 