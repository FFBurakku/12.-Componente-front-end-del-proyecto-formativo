function guardarAgendamiento() {

    let tipoDocumento = document.getElementById("tipoDocumento").value;
    let documento = document.getElementById("documento").value;
    let nombre = document.getElementById("nombre").value;
    let apellidos = document.getElementById("apellidos").value;
    let edad = document.getElementById("edad").value;
    let fecha = document.getElementById("fecha").value;
    let origen = document.getElementById("origen").value;
    let destino = document.getElementById("destino").value;
    let hora = document.getElementById("hora").value;
    let motivo = document.getElementById("motivo").value;

    let mensaje = document.getElementById("mensaje");

    if (
        tipoDocumento === "" ||
        documento === "" ||
        nombre === "" ||
        apellidos === "" ||
        edad === "" ||
        fecha === "" ||
        origen === "" ||
        destino === "" ||
        hora === "" ||
        motivo === ""
    ) {
        mensaje.style.color = "red";
        mensaje.innerText = "Por favor complete todos los campos";
        return;
    }

    let nuevoAgendamiento = {
        tipoDocumento,
        documento,
        nombre,
        apellidos,
        edad,
        fecha,
        origen,
        destino,
        hora,
        motivo
    };

    let lista = JSON.parse(localStorage.getItem("agendamientos")) || [];
    lista.push(nuevoAgendamiento);
    localStorage.setItem("agendamientos", JSON.stringify(lista));

    mensaje.style.color = "green";
    mensaje.innerText = "Agendamiento guardado correctamente";

    document.getElementById("tipoDocumento").value = "";
    document.getElementById("documento").value = "";
    document.getElementById("nombre").value = "";
    document.getElementById("apellidos").value = "";
    document.getElementById("edad").value = "";
    document.getElementById("fecha").value = "";
    document.getElementById("origen").value = "";
    document.getElementById("destino").value = "";
    document.getElementById("hora").value = "";
    document.getElementById("motivo").value = "";
}

function guardarTraslado() {

    let tipoDocumento = document.getElementById("tipoDocumentoT").value;
    let documento = document.getElementById("documentoT").value;
    let nombre = document.getElementById("nombreT").value;
    let apellidos = document.getElementById("apellidosT").value;
    let fecha = document.getElementById("fechaT").value;
    let horaOrigen = document.getElementById("horaOrigen").value;
    let horaLlegada = document.getElementById("horaLlegada").value;
    let placa = document.getElementById("placa").value;
    let origen = document.getElementById("origenT").value;
    let destino = document.getElementById("destinoT").value;

    let mensaje = document.getElementById("mensajeT");

    if (
        tipoDocumento === "" ||
        documento === "" ||
        nombre === "" ||
        apellidos === "" ||
        fecha === "" ||
        horaOrigen === "" ||
        horaLlegada === "" ||
        placa === "" ||
        origen === "" ||
        destino === ""
    ) {
        mensaje.style.color = "red";
        mensaje.innerText = "Por favor complete todos los campos";
        return;
    }

    let nuevoTraslado = {
        tipoDocumento,
        documento,
        nombre,
        apellidos,
        fecha,
        horaOrigen,
        horaLlegada,
        placa,
        origen,
        destino
    };

    let lista = JSON.parse(localStorage.getItem("traslados")) || [];
    lista.push(nuevoTraslado);
    localStorage.setItem("traslados", JSON.stringify(lista));

    mensaje.style.color = "green";
    mensaje.innerText = "Traslado guardado correctamente";

    document.getElementById("tipoDocumentoT").value = "";
    document.getElementById("documentoT").value = "";
    document.getElementById("nombreT").value = "";
    document.getElementById("apellidosT").value = "";
    document.getElementById("fechaT").value = "";
    document.getElementById("horaOrigen").value = "";
    document.getElementById("horaLlegada").value = "";
    document.getElementById("placa").value = "";
    document.getElementById("origenT").value = "";
    document.getElementById("destinoT").value = "";
}

function mostrarAgendamientos() {

    let lista = JSON.parse(localStorage.getItem("agendamientos")) || [];

    let tabla = document.getElementById("tablaAgendamientos");
    if (!tabla) return;

    tabla.innerHTML = "";

    lista.forEach((item, index) => {
        tabla.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.tipoDocumento}</td>
                <td>${item.documento}</td>
                <td>${item.nombre}</td>
                <td>${item.apellidos}</td>
                <td>${item.origen}</td>
                <td>${item.destino}</td>
                <td>${item.fecha}</td>
                <td>${item.hora}</td>
            </tr>
        `;
    });
}

function mostrarTraslados() {

    let lista = JSON.parse(localStorage.getItem("traslados")) || [];

    let tabla = document.getElementById("tablaTraslados");
    if (!tabla) return;

    tabla.innerHTML = "";

    lista.forEach((item, index) => {
        tabla.innerHTML += `
            <tr>
               <td>${index + 1}</td>
                <td>${item.tipoDocumento}</td>
                <td>${item.documento}</td>
                <td>${item.nombre}</td>
                <td>${item.apellidos}</td>
                <td>${item.origen}</td>
                <td>${item.destino}</td>
                <td>${item.fecha}</td>
                <td>${item.horaOrigen}</td>
                <td>${item.horaLlegada}</td>
                <td>${item.placa}</td>
            </tr>
        `;
    });
}