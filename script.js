function scrollToSection() {
    document.getElementById("about").scrollIntoView({
        behavior: "smooth"
    });
}

function animateCounter(id, target, suffix = "") {
    let count = 0;
    const step = Math.ceil(target / 100);

    const timer = setInterval(() => {
        count += step;

        if (count >= target) {
            count = target;
            clearInterval(timer);
        }

        document.getElementById(id).innerHTML = count + suffix;

    }, 20);
}

window.onload = () => {

    animateCounter("counter1", 2500, "+");
    animateCounter("counter2", 840, "+");
    animateCounter("counter3", 98, "%");

};

document.querySelector("form").addEventListener("submit", function(e) {

    e.preventDefault();

    alert("Thank you! Your message has been received.");

    this.reset();

});