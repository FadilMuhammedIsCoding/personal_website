window.addEventListener('scroll', function () {
    localStorage.scrollY = window.scrollY;
})

window.addEventListener('load', function () {
    window.scrollTo(0, localStorage.scrollY || 0);
})
