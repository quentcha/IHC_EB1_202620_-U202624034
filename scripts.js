// Navegación entre las 3 interfaces
function mostrar(n) {
  for (let i = 1; i <= 3; i++) {
    document.getElementById('p' + i).classList.toggle('activa', i === n);
    document.getElementById('s' + i).classList.toggle('activo', i === n);
  }
  marcarBarra(n === 1 ? 'b1' : n === 3 ? 'b3' : 'b4');
}

function marcarBarra(idActivo) {
  ['b1', 'b2', 'b3', 'b4'].forEach(id => {
    document.getElementById(id).classList.toggle('activo', id === idActivo);
  });
}

function irACitas() {
  mostrar(1);
  marcarBarra('b2');
}

mostrar(1);

// Pantalla 1: Trabajadores
const horariosPorDia = {
  'Hoy': '6:30 pm',
  'Mañana': '5:30 pm',
  'Esta semana': '7:00 pm'
};

function seleccionarChip(chipEl) {
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('activo'));
  chipEl.classList.add('activo');
  actualizarResumen();
}

function actualizarResumen() {
  const diaActivo = document.querySelector('.chip.activo')?.dataset.dia || 'Hoy';
  const esp = document.getElementById('espSelect').value;

  const hora = horariosPorDia[diaActivo] || '6:30 pm';
  document.getElementById('horarioSugerido').textContent = `Horario sugerido: ${diaActivo}, ${hora}`;

  if (esp === 'Cardiología') {
    document.getElementById('resCosto').textContent = 'S/ 110';
    document.getElementById('resTraslado').textContent = '25 min';
  } else if (esp === 'Neurología') {
    document.getElementById('resCosto').textContent = 'S/ 105';
    document.getElementById('resTraslado').textContent = '20 min';
  } else {
    document.getElementById('resCosto').textContent = 'S/ 80';
    document.getElementById('resTraslado').textContent = '20 min';
  }

  document.getElementById('ok1').hidden = true;
  document.getElementById('err1').hidden = true;
}

function confirmar() {
  const esp = document.getElementById('espSelect').value;
  if (!esp) {
    document.getElementById('err1').hidden = false;
    document.getElementById('ok1').hidden = true;
    return;
  }
  document.getElementById('err1').hidden = true;
  document.getElementById('ok1').hidden = false;
}

function toggleNotif() {
  const box = document.getElementById('notifBox');
  box.hidden = !box.hidden;
}

// Pantalla 2: IA simulada y accesibilidad
const especialidades = ['Medicina General', 'Neurología', 'Cardiología'];
let indice = 0;

function hablar() {
  document.getElementById('sintomas').value = 'Me duele la cabeza desde ayer';
  document.getElementById('estadoVoz').hidden = false;
  document.getElementById('err2').hidden = true;
}

function analizar() {
  const texto = document.getElementById('sintomas').value.trim().toLowerCase();
  if (!texto) {
    document.getElementById('err2').hidden = false;
    document.getElementById('sugerencia').hidden = true;
    return;
  }

  document.getElementById('err2').hidden = true;
  if (texto.includes('cabeza') || texto.includes('mareo')) {
    indice = 1;
  } else if (texto.includes('pecho') || texto.includes('corazón') || texto.includes('palpit')) {
    indice = 2;
  } else {
    indice = 0;
  }

  document.getElementById('espec').textContent = especialidades[indice];
  document.getElementById('sugerencia').hidden = false;
}

function cambiar() {
  indice = (indice + 1) % especialidades.length;
  document.getElementById('espec').textContent = especialidades[indice];
}

function aceptar() {
  const espSugerida = especialidades[indice];
  const select = document.getElementById('espSelect');
  if ([...select.options].some(opt => opt.value === espSugerida)) {
    select.value = espSugerida;
    actualizarResumen();
  }
  mostrar(1);
  document.getElementById('ok1').hidden = false;
}

function toggleAyuda() {
  const box = document.getElementById('ayudaBox');
  box.hidden = !box.hidden;
}

// Pantalla 3: Perfiles familiares
const familia = {
  'Yo': { cita: 'Medicina General', fecha: '15 dic, 6:30 pm', estado: 'Confirmada', falta: null },
  'Mamá': { cita: 'Cardiología', fecha: '12 dic, 9:00 am', estado: 'Confirmada', falta: 'Orden médica' },
  'Mateo': { cita: 'Pediatría', fecha: '14 dic, 4:00 pm', estado: 'Pendiente', falta: 'Carné de seguro' }
};

const requisitos = ['DNI', 'Orden médica', 'Carné de seguro'];
let familiarActual = 'Yo';

function renderRequisitos(f) {
  const cont = document.getElementById('lista');
  cont.innerHTML = '';

  requisitos.forEach(req => {
    const esFaltante = req === f.falta;
    const fila = document.createElement('div');
    fila.className = 'req-item';

    const texto = document.createElement('span');
    texto.textContent = (esFaltante ? '☐ ' : '☑ ') + req;
    fila.appendChild(texto);

    if (esFaltante) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-subir';
      btn.textContent = 'Subir';
      btn.onclick = () => {
        f.falta = null;
        if (f.estado === 'Pendiente') f.estado = 'Confirmada';
        elegir(familiarActual);
      };
      fila.appendChild(btn);
    }

    cont.appendChild(fila);
  });
}

function elegir(nombre, el) {
  familiarActual = nombre;
  if (el) {
    document.querySelectorAll('.avatar').forEach(a => a.classList.remove('activo'));
    el.classList.add('activo');
  }

  const f = familia[nombre];
  document.getElementById('fCita').textContent = 'Próxima cita: ' + f.cita;
  document.getElementById('fFecha').textContent = f.fecha;

  const estadoEl = document.getElementById('fEstado');
  estadoEl.textContent = f.estado;
  estadoEl.className = 'estado' + (f.estado === 'Pendiente' ? ' pend' : '');

  document.getElementById('fNombre').textContent = nombre;
  renderRequisitos(f);

  document.getElementById('fIA').textContent = f.falta
    ? `Falta: ${f.falta}. Súbela antes de la cita.`
    : 'Todo listo para la cita.';
}

function toggleAgregarFamiliar() {
  const form = document.getElementById('formAgregar');
  form.hidden = !form.hidden;
  if (!form.hidden) {
    document.getElementById('nuevoNombre').focus();
  }
}

function agregarFamiliar() {
  const input = document.getElementById('nuevoNombre');
  const nombre = input.value.trim();
  if (!nombre || familia[nombre]) return;

  familia[nombre] = {
    cita: 'Medicina General',
    fecha: '18 dic, 10:00 am',
    estado: 'Pendiente',
    falta: 'DNI'
  };

  const contenedorAvatares = document.querySelector('.avatares');
  const btnAgregar = contenedorAvatares.lastElementChild;

  const nuevoBtn = document.createElement('button');
  nuevoBtn.type = 'button';
  nuevoBtn.className = 'avatar';
  nuevoBtn.innerHTML = '<div>🙂</div><span>' + nombre + '</span>';
  nuevoBtn.onclick = function () {
    elegir(nombre, this);
  };

  contenedorAvatares.insertBefore(nuevoBtn, btnAgregar);
  input.value = '';
  document.getElementById('formAgregar').hidden = true;
  elegir(nombre, nuevoBtn);
}

function agendarParaFamiliar() {
  mostrar(1);
  document.getElementById('ok1').textContent = `✓ Listo para agendar cita para ${familiarActual}. Selecciona especialidad y confirma.`;
  document.getElementById('ok1').hidden = false;
}

function togglePrivacidad(event) {
  event.preventDefault();
  const box = document.getElementById('privacidadBox');
  box.hidden = !box.hidden;
}

elegir('Yo');