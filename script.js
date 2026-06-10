document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('btn-cta');

    btn.addEventListener('click', () => {
        window.scrollTo({
            top: document.getElementById('colecciones').offsetTop,
            behavior: 'smooth'
        });
        console.log("El usuario quiere ver las colecciones.");
    });
});
