const menuBar = document.querySelector("#menu");
const listBar = document.querySelector("#list");
const closeIcon = document.querySelector("#close")

menuBar.addEventListener("click", () => {
    listBar.classList.toggle("hidden");
    menuBar.classList.add("hidden");
    closeIcon.classList.remove("hidden")
});
closeIcon.addEventListener("click", () => {
    closeIcon.classList.add("hidden");
    menuBar.classList.remove("hidden");
    listBar.classList.add("hidden");

})


document.querySelectorAll('.flip-card').forEach(card => {

    card.addEventListener('click', function (e) {

        if (e.target.closest('a')) return;

        
        if (window.matchMedia('(hover: none)').matches) {
            this.classList.toggle('active');
        }

    });

});

const swiper = new Swiper('.mySwiper', {
    slidesPerView: 'auto',
    spaceBetween: 20,
    freeMode: true,
    loop: true,
    grabCursor: true,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
});



const question = document.querySelectorAll(".questionbtn")

question.forEach((btn) => {
    btn.addEventListener("click", () => {

        const parentDiv = btn.parentElement;
        const answere = parentDiv.querySelector(".answerebtn");
        const positive=btn.querySelector(".positivebar");
        const negative=btn.querySelector(".negativebar")
        if (answere.classList.contains("max-h-0")) {
            answere.classList.remove("max-h-0");
            answere.style.maxHeight = answere.scrollHeight + "px";
        } else {
            answere.style.maxHeight = "0px";
            answere.classList.add("max-h-0")
        }
        positive.classList.toggle("hidden");
         negative.classList.toggle("hidden");


    });
});












