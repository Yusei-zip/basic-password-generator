function borrarHistorial() {
    if(historial.length === 0) {
        mostrarMensaje("No hay historial para borrar", "info");
        return;
    }
            confirmacion = confirm("¿Estás seguro de querer borrar todo el historial?");
            if (!confirmacion) {
                return;
            }
            historial = [];
            localStorage.removeItem("historial");
            mostrarMensaje("Historial borrado", "error");
            setTimeout(() => {
                location.reload();
            }
                , 2000);
        }

        function refrescarPagina() {
            location.reload();
        }

        function borrarUltimoregistro() {
            if (historial.length === 0) {
                mostrarMensaje("No hay registros para borrar", "info");
                return;
            }
            historial.pop();
            localStorage.setItem("historial", JSON.stringify(historial));
            mostrarMensaje("Última contraseña borrada", "error");
            setTimeout(() => {
                location.reload();
                
            }, 1000);
            
            
        }

        /*function copiarAlPortapapeles(texto) {
            navigator.clipboard.writeText(texto).then(function () {
                alert('Contraseña copiada al portapapeles');
            }, function (err) {
                alert('Error al copiar la contraseña: ', err);
            });
        }
        */