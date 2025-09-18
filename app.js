document.addEventListener('DOMContentLoaded', () => {

    // Función para mostrar secciones con transición
    function mostrarSeccion(id) {
        document.querySelectorAll('section').forEach(sec => {
            sec.classList.remove('active');
        });
        const section = document.getElementById(id);
        section.classList.add('active');
    }

    // Inicializar mostrando inicio
    mostrarSeccion('inicio');

    // Enlazar navbar
    document.querySelectorAll('.navbar .nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = e.target.getAttribute('onclick').match(/'(\w+)'/)[1];
            mostrarSeccion(target);
        });
    });

    // Formulario contacto
    const formContacto = document.querySelector('#contacto form');
    if(formContacto){
        formContacto.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('¡Mensaje enviado! Nos pondremos en contacto pronto.');
            formContacto.reset();
        });
    }

    // Formulario login
    const formLogin = document.querySelector('#login form');
    if(formLogin){
        formLogin.addEventListener('submit', (e) => {
            e.preventDefault();
            const usuario = document.getElementById('usuario').value;
            const contrasena = document.getElementById('contrasena').value;
            if(usuario === "" || contrasena === ""){
                alert("Por favor completa todos los campos");
            } else {
                alert(`Bienvenido, ${usuario}`);
                formLogin.reset();
            }
        });
    }

});
