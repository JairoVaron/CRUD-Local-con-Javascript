let listaEmpleados = [];

const objetoEmpleado = {
    id: '',
    nombre: '',
    puesto: ''
}

let editando = false;

const formulario = document.querySelector('#formulario');
const nombreImput = document.querySelector('#nombre');
const puestoImput = document.querySelector('#puesto');
const btnAgregar = document.querySelector('#btnAgregar');

formulario.addEventListener('submit', validarFormulario);

function validarFormulario(e) {
    e.preventDefault();

    if(nombreImput.value === '' || puestoImput.value === '') {
        alert('Todos los campos son obligatorios');
        return;
    }

    if(editando) {
        editarEmpleado();
        editando = false; 
    } else {
        objetoEmpleado.id = Date.now();
        objetoEmpleado.nombre = nombreImput.value;
        objetoEmpleado.puesto = puestoImput.value;

        agregarEmpleado();
    }
}

function agregarEmpleado() {
    listaEmpleados.push({...objetoEmpleado});

    mostrarEmpleado();

    formulario.reset();

    limpiarObjeto();
}

function limpiarObjeto() {
    objetoEmpleado.id = '';
    objetoEmpleado.nombre = '';
    objetoEmpleado.puesto = '';
}

function mostrarEmpleado() {

    limpiarHTML();

    const divEmpleados = document.querySelector('.div_empleados');

    listaEmpleados.forEach(empleado => {
        const {id, nombre, puesto} = empleado;

        const parrado = document.createElement('p');
        parrado.textContent = `ID: ${id} - Nombre: ${nombre} - Puesto: ${puesto} - `;
        parrado.dataset.id = id;

        /* BOTON EDITAR */
        const editarBoton = document.createElement('button');
        editarBoton.onclick = () => cargarEmpleado(empleado);
        editarBoton.textContent = 'Editar';
        editarBoton.classList.add('btn', 'btn_editar');
        parrado.append(editarBoton);

        /* BOTON ELIMINAR */
        const eliminarBoton = document.createElement('button');
        eliminarBoton.onclick = () => eliminarEmpleado(id);
        eliminarBoton.textContent = 'Eliminar';
        eliminarBoton.classList.add('btn', 'btn_eliminar');
        parrado.append(eliminarBoton);

        /* SEPARADOR */
        const hr = document.createElement('hr');

        divEmpleados.appendChild(parrado);
        divEmpleados.appendChild(hr);
    });
}

/* CARGAR EMPLEADO */
function cargarEmpleado(empleado) {
    const{id, nombre, puesto} = empleado;

    nombreImput.value = nombre;
    puestoImput.value = puesto;
    objetoEmpleado.id = id;

    formulario.querySelector('button[type="submit"]').textContent = 'Actualizar';
    editando = true;
}

/* EDITAR EMPLEADO */
function editarEmpleado(){
    objetoEmpleado.nombre = nombreImput.value;
    objetoEmpleado.puesto = puestoImput.value;

    listaEmpleados.map(empleado => {
        if(empleado.id === objetoEmpleado.id) {
            empleado.id = objetoEmpleado.id;
            empleado.nombre = objetoEmpleado.nombre;
            empleado.puesto = objetoEmpleado.puesto;
        }
    });

    limpiarHTML();
    mostrarEmpleado();

    formulario.reset();
    formulario.querySelector('button[type="submit"]').textContent = 'Agregar';
    editando = false;
}

/* ELIMINAR EMPLEADO */
function eliminarEmpleado(id) {
    listaEmpleados = listaEmpleados.filter(empleado => empleado.id !== id);

    limpiarHTML();
    mostrarEmpleado();
}

function limpiarHTML() {
    const divEmpleados = document.querySelector('.div_empleados');
    while(divEmpleados.firstChild) {
        divEmpleados.removeChild(divEmpleados.firstChild);
    }
}