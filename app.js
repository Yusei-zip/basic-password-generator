let historial = JSON.parse(localStorage.getItem("historial")) || [];
        const inputLong = document.getElementById('longitud');
        const btnGenerar = document.getElementById('btnGenerar');
        const btnCopiar = document.getElementById('btnCopiar');
        const btnBorrar = document.getElementById('btnBorrar');
        const passwordBox = document.getElementById('passwordBox');
        const tabla = document.getElementById('tabla-historial');
        const tbody = document.getElementById('tbody-historial');

        // Si hay historial previo, mostrarlo en la tabla
        if (historial.length > 0) {
            document.getElementById("tabla-historial").style.display = "table";
            historial.forEach(dato => agregarFila(dato));
            mostrarMensaje("Historial cargado", "exito");
        } else {
            document.getElementById("tabla-historial").style.display = "none";
            mostrarMensaje("No hay historial previo", "warning");

        }

        

        function longitudrandom() {
            let longitudAleatoria = Math.floor(Math.random() * (64 - 4 + 1)) + 4;
            inputLong.value = longitudAleatoria;
            generarPassword(longitudAleatoria);
        }

        function generarPassword(longitudAleatoria) {
            let longitud;
            if (longitudAleatoria) {
                longitud = longitudAleatoria;
            } else {
                longitud = document.getElementById("longitud").value;
                if (longitud < 4 || longitud > 64) {
                    mostrarMensaje("La longitud debe estar entre 4 y 64", "error");
                    return;
                }

            }


            let caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+[]{}|;:,.<>?";
            let password = "";
            for (let i = 0; i < longitud; i++) {
                let random = Math.floor(Math.random() * caracteres.length);
                password += caracteres.charAt(random);
            }

            //passwordBox.textContent = password;
            navigator.clipboard.writeText(password).then(() => mostrarMensaje("Contraseña generada", "exito"));


            let fechaHora = new Date().toLocaleString();

            const registro = { password, longitud, fechaHora };

            historial.push(registro);
            localStorage.setItem("historial", JSON.stringify(historial));

            // Mostrar tabla y agregar fila
            document.getElementById("tabla-historial").style.display = "table";
            agregarFila(registro);
        }

        // Función para agregar fila a tabla
        function agregarFila(data) {
            let tabla = document.getElementById("tabla-historial"); //enlazar la tabla con las filas
            const fila = document.createElement('tr'); //crear el elemento fila

            const tdPwd = document.createElement('td');
            tdPwd.textContent = data.password;
            const tdLong = document.createElement('td');
            tdLong.textContent = data.longitud;
            const tdFecha = document.createElement('td');
            tdFecha.textContent = data.fechaHora;

            fila.appendChild(tdPwd);
            fila.appendChild(tdLong);
            fila.appendChild(tdFecha);


            if (tbody.firstChild) tbody.insertBefore(fila, tbody.firstChild); //insertar al principio 
            else tbody.appendChild(fila);
        }

        function mostrarMensaje(texto, tipo = "info") {
            const contenedor = document.getElementById("notificaciones");

            const toast = document.createElement("div");
            toast.classList.add("toast", tipo);
            toast.textContent = texto;

            contenedor.appendChild(toast);

            // animación de entrada
            setTimeout(() => {
                toast.style.opacity = "1";
                toast.style.transform = "translateX(0)";
            }, 10);

            // desaparecer a los 2.5s
            setTimeout(() => {
                toast.style.opacity = "0";
                toast.style.transform = "translateX(20px)";
                setTimeout(() => toast.remove(), 300);
            }, 2500);
        }
