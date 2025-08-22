let Formulario = document.getElementById("Formulario");
let Alerta = document.getElementById("Alerta");
let campos = document.querySelectorAll(".campo");
let tooltip = document.querySelectorAll(".tooltip");
let radio = document.querySelectorAll('.radio');

Formulario.addEventListener('submit', e => {
    e.preventDefault();
    // Validacion de inputs
    let Nombre = document.getElementById("Nombre").value;
    let Apellido = document.getElementById("Apellido").value;
    let Email = document.getElementById("Email").value;
    let Mensaje = document.getElementById("Mensaje").value;
    
    let valido = true;

    let error__nombre = document.querySelector('.nombre__error');
    if (Nombre == '') {
        error__nombre.style.display = "inline-block";
        valido = false;
    }else{
        error__nombre.style.display = "none";
    }

    let error__apell = document.querySelector('.apell__error');
    if (Apellido == '') {
        error__apell.style.display = "inline-block";
        valido = false;
    }else{
        error__apell.style.display = "none";
    }


    let email__error = document.querySelector('.email__error');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(Email)) {
        email__error.style.display = "inline-block";
        valido = false;
    }else{
        email__error.style.display = "none";
    }


    let mes__error = document.querySelector('.mes__error');
    if (Mensaje == '') {
        mes__error.style.display = "inline-block";
        valido = false;
    }else{
        mes__error.style.display = "none";
    }
    
    let type__error = document.querySelector('.type__error');
    let checked = document.querySelector('input[name="Check"]:checked');
    if (!checked) {
        type__error.style.display = "inline-block";
        valido = false;
    }else{
        type__error.style.display = "none";
    }

    let conf__error = document.querySelector('.conf__error');
    let Consent = document.querySelector('input[name="Consent"]:checked');
    if (!Consent) {
        conf__error.style.display = "inline-block";
        valido = false;
    }else{
        conf__error.style.display = "none";
    }
    // Mensaje
    if (valido) {
        Alerta.classList.add('activa');
    setInterval(() =>{
        Alerta.classList.remove('activa');
    }, 3000);
    Formulario.reset();
    }
});