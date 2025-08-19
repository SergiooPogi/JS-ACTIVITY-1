const toggle = document.getElementById('toggleDark');
const body = document.querySelector('body');
const text = document.getElementById('text');

// dito yung images path
const party = "pics/party-cat.gif";   
const relapse = "pics/relapse.jpg"; 
//condition pag toggled
toggle.addEventListener('click', function () {
    body.classList.toggle('dark');

    if (body.classList.contains('dark')) {
        toggle.src = relapse;  // ito yung sa dark mode
        text.textContent = "Me after mag 10pm"
    } else {
        toggle.src = party;   // para naman sa light mode
        text.textContent = "Me bago mag 10pm"
    }
});
