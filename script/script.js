const icon = document.getElementById('icon-mobail');
const ul = document.getElementById('ul-mobail');

if (icon && ul) {
    icon.addEventListener('click', (event) => {
        event.stopPropagation();
        ul.classList.toggle('mobail-nav1');
    });

    ul.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            ul.classList.remove('mobail-nav1');
        });
    });

    document.addEventListener('click', (event) => {
        if (
            ul.classList.contains('mobail-nav1') &&
            !ul.contains(event.target) &&
            !icon.contains(event.target)
        ) {
            ul.classList.remove('mobail-nav1');
        }
    });
}