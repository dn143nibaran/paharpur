
const clickableElements = document.querySelectorAll('a, button, input[type="submit"], input[type="button"]');

document.addEventListener("DOMContentLoaded", function () {
    const navLinks = document.querySelectorAll(".navigation a");
    const sections = document.querySelectorAll(".section");

    navLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();

            sections.forEach(section => {
                section.style.display = "none";
                section.classList.remove("fade-in");
            });

            const targetId = this.getAttribute("data-section");
            const targetSection = document.getElementById(targetId);

            targetSection.style.display = "block";
            targetSection.classList.add("fade-in");
        });
    });
});



// alert messege sections
document.addEventListener('DOMContentLoaded', function () {
    // Select all <a> and <button> elements (clickable)
    const clickableElements = document.querySelectorAll('a, button');

    clickableElements.forEach(function (element) {
        element.addEventListener('click', function (event) {
            alert(`You clicked: ${element.tagName} - "${element.innerText.trim()}"`);
            // Optional: prevent default action like link navigation
            // event.preventDefault();
        });
    });
});
// const clickableElements = document.querySelectorAll('a, button, input[type="submit"], input[type="button"]');
if (!['checkbox', 'radio'].includes(element.type)) {
  // add alert
}


