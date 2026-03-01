// 1. EL EVENTO PRINCIPAL (Como el "public static void main" en Java)
// Esperamos a que todo el HTML se cargue antes de ejecutar nada.
// Si intentamos buscar elementos antes de que existan, JS dará error (null).
document.addEventListener("DOMContentLoaded", function() {
    
    // 2. SELECCIÓN DE ELEMENTOS (Declaración de Objetos)
    // Usamos 'const' porque la referencia al elemento HTML nunca cambiará.
    // document.querySelector es como buscar en una base de datos por ID o Clase.
    const header = document.querySelector('.headerContainer');
    const nav = document.getElementById('navbar');
    const titulo = document.querySelector('.hero h3');
    const section3 = document.querySelector('.manifesto');
    const manoIzq = document.querySelector('.manifesto-manoIzq');
    const manoDer = document.querySelector('.manifesto-manoDer');

    // 3. EVENTO SCROLL (El "Oído" del código)
    // Cada vez que el usuario mueve la rueda del mouse, se ejecuta esta función anónima.
    window.addEventListener('scroll', function() {
        // --- LÓGICA NAVBAR ---
        // Calculamos la altura actual del header
        const alturaHeader = header.offsetHeight;

        // Condicional simple: Si bajamos más del 75% del header...
        if (window.scrollY > (alturaHeader * 0.75)) {
            nav.classList.add('mostrar'); // Agregamos clase CSS (manipulación de estilos)
            nav.classList.add('mostrar');
        } else {
            nav.classList.remove('mostrar'); // Quitamos clase CSS
            nav.classList.remove('mostrar');
        }

        // --- LÓGICA OPACIDAD SECCIÓN 1 (Scroll-Linked) ---
        // getBoundingClientRect() nos dice dónde está el elemento respecto a la ventana visible
        const rect = titulo.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        // Distancia del centro del texto al centro de la pantalla
        const distanciaCentro = Math.abs((rect.top + rect.height / 2) - (windowHeight / 2));
        
        // Fórmula matemática: Mientras más lejos del centro, menor es el número (opacidad)
        const opacidad = 1 - (distanciaCentro / (windowHeight / 2));

        // Aplicamos el estilo directamente al elemento (Style inline)
        // Math.max(0, ...) asegura que no sea negativo. Math.min(1, ...) asegura que no pase de 1.
        titulo.style.opacity = Math.max(0, Math.min(1, opacidad));

        // --- LÓGICA PARALLAX HORIZONTAL SECCIÓN 3 ---
        const rect3 = section3.getBoundingClientRect();
        
        // Calculamos porcentaje de desplazamiento basado en posición vertical
        let desplazamiento = (rect3.top / windowHeight) * 100;
        
        desplazamiento = Math.max(0, desplazamiento); 
        
        // Movemos las manos horizontalmente usando CSS Transform desde JS
        manoIzq.style.transform = `translateX(-${desplazamiento}%)`;
        manoDer.style.transform = `translateX(${desplazamiento}%)`;
    });

    // --- LÓGICA FADE IN SECCIÓN 2 (Sincronizada y Condicional) ---
    // 1. Definimos el "Target" (Objetivo a vigilar)
    const section2 = document.querySelector('.intro');
    // 2. Definimos los elementos que vamos a animar (Hijos)
    const elementosSection2 = document.querySelectorAll('.intro-text, .intro-image');

    // 3. Instanciamos el Observador (new Class en POO)
    const observerSection2 = new IntersectionObserver(function(entries) {
        // 'entries' es un array porque un solo observador podría vigilar muchos objetos a la vez.
        entries.forEach(function(entry) {
            // entry.isIntersecting: Booleano (true/false). ¿Está visible el elemento?
            if (entry.isIntersecting) {
                // -> ESTADO ACTIVO: Agregamos la clase CSS que tiene opacity: 1
                elementosSection2.forEach(function(el) {
                    el.classList.add('visible-left');
                });
            } else {
                // -> ESTADO INACTIVO (Salimos de la pantalla)
                // LÓGICA DE RESET: ¿Queremos que la animación se repita?
                // entry.boundingClientRect.top > 0 significa que el elemento está POR DEBAJO de la pantalla.
                // O sea, el usuario hizo scroll hacia ARRIBA y dejó la sección abajo.
                if (entry.boundingClientRect.top > 0) {
                    elementosSection2.forEach(function(el) {
                        el.classList.remove('visible-left'); // Quitamos la clase para reiniciar el efecto
                        el.classList.remove('visible-left');
                    });
                }
                // Si sale por arriba (top < 0), NO quitamos la clase. Al subir, el contenido ya estará visible.
            }
        });
    }, { threshold: 0.2 }); // Se activa cuando el 20% del elemento es visible
    }, { threshold: 0.2 });

    // 4. Activamos la vigilancia
    observerSection2.observe(section2);

    // --- LÓGICA FADE IN SECCIÓN 4 (Desde la derecha) ---
    // (Misma lógica que Sección 2, pero con clase 'visible-right')
    const section4 = document.querySelector('.about');
    const elementosSection4 = document.querySelectorAll('.about-text, .about-image');

    const observerSection4 = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                elementosSection4.forEach(function(el) {
                    el.classList.add('visible-right');
                });
            } else if (entry.boundingClientRect.top > 0) { // Reset solo si scrolleamos hacia arriba
            } else if (entry.boundingClientRect.top > 0) {
                elementosSection4.forEach(function(el) {
                    el.classList.remove('visible-right');
                });
            }
        });
    }, { threshold: 0.2 });

    observerSection4.observe(section4);

    // --- LÓGICA FADE IN SECCIÓN 5 (Desde abajo con retraso) ---
    // (Misma lógica, clase 'visible-up')
    const section5 = document.querySelector('.contact');
    const elementosSection5 = document.querySelectorAll('.contact-form-container h2, .section5-description, .section5-form');

    const observerSection5 = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                elementosSection5.forEach(function(el) {
                    el.classList.add('visible-up');
                });
            } else if (entry.boundingClientRect.top > 0) { // Reset
            } else if (entry.boundingClientRect.top > 0) {
                elementosSection5.forEach(function(el) {
                    el.classList.remove('visible-up');
                });
            }
        });
    }, { threshold: 0.2 });

    if (section5) observerSection5.observe(section5);

    // --- LÓGICA CONTADOR DE PALABRAS SECCIÓN 5 ---
    // Seleccionamos el textarea y el parrafito donde mostraremos el número
    const textareaMensaje = document.getElementById('mensaje');
    const contadorPalabras = document.getElementById('contador-palabras');

    // Verificamos que existan para evitar errores si cambiamos el HTML
    if (textareaMensaje && contadorPalabras) {
        // Evento 'input': Se dispara cada vez que escribes una letra
        textareaMensaje.addEventListener('input', function() {
            // 'this' se refiere al elemento que disparó el evento (el textarea)
            // .trim() elimina espacios al inicio y final (como en Java)
            const texto = this.value.trim();
            
            // Lógica para contar palabras:
            // 1. split(/\s+/): Corta el texto usando una Expresión Regular. 
            //    \s+ significa "cualquier espacio en blanco (espacio, enter, tab) repetido 1 o más veces".
            // 2. filter(): Elimina los elementos vacíos que quedan si el usuario escribe muchos espacios.
            const palabras = texto.split(/\s+/).filter(function(word) {
                return word.length > 0;
            });
            
            // Calculamos cuántas quedan
            const restantes = 500 - palabras.length;
            
            // Math.max(0, ...) asegura que si se pasa, muestre 0 y no números negativos (-1, -2...)
            contadorPalabras.textContent = "Palabras restantes: " + Math.max(0, restantes);
            
            // Opcional: Cambiar color si se pasa del límite
            if (restantes < 0) {
                contadorPalabras.style.color = "red";
            } else {
                contadorPalabras.style.color = "#999";
            }
        });
    }

    // --- LÓGICA VALIDACIÓN CAMPOS SECCIÓN 5 ---
    // Seleccionamos inputs y sus respectivos mensajes de error (span)
    const inputNombre = document.getElementById('nombre');
    const errorNombre = document.getElementById('error-nombre');
    const inputEmail = document.getElementById('email');
    const errorEmail = document.getElementById('error-email');
    const inputEdad = document.getElementById('edad');
    const errorEdad = document.getElementById('error-edad');

    // Validación Nombre
    if (inputNombre) {
        inputNombre.addEventListener('input', function() {
            const valor = this.value;
            // Misma lógica de split para contar palabras del nombre
            const palabras = valor.trim().split(/\s+/).filter(w => w.length > 0);
            
            if (valor.length === 60) {
                errorNombre.textContent = "Límite de caracteres alcanzados";
            } else if (palabras.length < 2 && valor.length > 0) {
                // Validamos que escriba al menos "Nombre Apellido"
                errorNombre.textContent = "Formato incorrecto (mínimo 2 palabras)";
            } else {
                errorNombre.textContent = ""; // Limpiamos el error si todo está bien
            }
        });
    }

    // Validación Email
    if (inputEmail) {
        inputEmail.addEventListener('input', function() {
            // Expresión Regular (Regex) para validar email:
            // ^      -> Inicio
            // [^\s@]+ -> Texto que NO sea espacio ni arroba
            // @      -> Una arroba
            // \.     -> Un punto literal
            // $      -> Fin
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            // .test() devuelve true o false si cumple el patrón
            if (!emailRegex.test(this.value) && this.value.length > 0) {
                errorEmail.textContent = "Formato de correo erróneo";
            } else {
                errorEmail.textContent = "";
            }
        });
    }

    // Validación Edad
    if (inputEdad) {
        inputEdad.addEventListener('input', function() {
            const edad = parseInt(this.value);
            if (edad < 18) {
                errorEdad.textContent = "Debes ser mayor de edad para consultar";
            } else if (edad > 100) {
                errorEdad.textContent = "Fuera de rango";
            } else {
                errorEdad.textContent = "";
            }
        });
    }

    // --- LÓGICA ENVÍO FORMULARIO SECCIÓN 5 ---
    const form = document.querySelector('.section5-form');
    const mensajeExito = document.getElementById('mensaje-exito');
    const selectHorario = document.getElementById('horario-consulta');

    if (form) {
        // Evento 'submit': Se dispara al presionar el botón o dar Enter
        form.addEventListener('submit', function(e) {
            // ¡IMPORTANTE! e.preventDefault()
            // Por defecto, los formularios recargan la página al enviarse.
            // Esto detiene ese comportamiento para que podamos manejarlo con JS.
            e.preventDefault(); 
            
            // Obtenemos el texto de la opción seleccionada en el select (no el value, sino lo que lee el usuario)
            const horarioTexto = selectHorario.options[selectHorario.selectedIndex].text;
            
            // Mostramos el mensaje de éxito
            mensajeExito.style.display = 'block';
            mensajeExito.innerHTML = "Muchas gracias por tu interés. Te llegará un mail con la fecha agendada en el horario que indicaste (<b>" + horarioTexto + "</b>). Si no te llega nada luego de unos minutos, revisa tu bandeja de spam.";
            
            // Opcional: Resetear el formulario visualmente
            // form.reset(); 
        });
    }
});
