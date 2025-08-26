let Formulario = document.getElementById("Formulario");
let Alerta = document.getElementById("Alerta");
let campos = document.querySelectorAll(".campo");
let tooltip = document.querySelectorAll(".tooltip");

Formulario.addEventListener('submit', e => {
    e.preventDefault();
    // Validacion de inputs
    let valido = true;
    campos.forEach(campo => {
        let tipo = campo.dataset.tipo;
        let tipoError = campo.dataset.error;
        let error = document.querySelector(tipoError);

        switch (tipo) {
            case 'Text':
                if (campo.value === '') {
                    error.style.display = 'inline-block';
                    valido = false;
                } else {
                    error.style.display = 'none';
                }
                break;
            case 'Email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(campo.value)) {
                    error.style.display = 'inline-block';
                    valido = false;
                } else {
                    error.style.display = 'none';
                }
                break;
            case 'Check':
                if (!campo.checked) {
                    error.style.display = "inline-block";
                    valido = false;
                } else {
                    error.style.display = "none";
                }

                break;
            case 'Rad':
                let seleccionado = document.querySelector(`input[name="${campo.name}"]:checked`);
                if (!seleccionado) {
                    error.style.display = "inline-block";
                    valido = false;
                } else {
                    error.style.display = "none";
                }
                break;
        }

    });
    // Mensaje
    if (valido) {
        Alerta.classList.add('activa');
        setInterval(() => {
            Alerta.classList.remove('activa');
        }, 3000);
        Formulario.reset();
    }
});