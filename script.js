document.addEventListener("DOMContentLoaded", function() {
    let CV = document.getElementById("res");

    if (CV) {
        CV.addEventListener("click", function () {
            window.open("Bhoomi_Mishra.pdf", "_blank");
        });
    }
});