/* ═══════════════════════════════════════════════════════════
   Don Carlos — Mecánica Automotriz
   Interactividad: menú, filtros de precios, cotizador,
   horarios, mapa y formulario de consulta.
   ═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* Números de contacto — ficticios */
  const WHATSAPP_TALLER = '51987654321';

  /* ─────────────────────────────────────────────────────────
     DATOS
     ───────────────────────────────────────────────────────── */

  /* Fotos servidas desde el CDN de Unsplash; si no hay red, cae al SVG de respaldo */
  const foto = (id, ancho) =>
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${ancho || 700}&q=80`;

  const SERVICIOS = [
    {
      icono: '🛠️',
      titulo: 'Mecánica general',
      texto: 'Motor, distribución, embrague, caja de cambios y tren delantero para toda marca.',
      puntos: ['Cambio de faja de tiempo', 'Rectificación de culata', 'Reparación de caja'],
      foto: foto('1486262715619-67b85e0b08d3'),
      alt: 'Correa de distribución y poleas del motor',
      respaldo: 'sedan.svg'
    },
    {
      icono: '🛢️',
      titulo: 'Mantenimiento preventivo',
      texto: 'El servicio que evita las averías caras. Aceite, filtros y revisión de 30 puntos.',
      puntos: ['Aceite mineral, semi o sintético', 'Filtros de aire, aceite y polen', 'Informe de 30 puntos'],
      foto: foto('1487754180451-c456f719a1fc'),
      alt: 'Mecánico rellenando aceite de motor',
      respaldo: 'sedan.svg'
    },
    {
      icono: '⚡',
      titulo: 'Electricidad automotriz',
      texto: 'Alternador, arrancador, cableado, luces y sistemas de confort.',
      puntos: ['Diagnóstico de fugas de corriente', 'Rebobinado y cambio de carbones', 'Instalación de alarmas'],
      foto: foto('1676337167752-2062c6ca7366'),
      alt: 'Pinzas de arranque conectadas a una batería de 12 V',
      respaldo: 'herramientas.svg'
    },
    {
      icono: '💻',
      titulo: 'Scanner y diagnóstico',
      texto: 'Escáner multimarca OBD-II: leemos códigos, datos en vivo y borramos fallas.',
      puntos: ['Lectura y borrado de códigos', 'Prueba de sensores en ruta', 'Reprogramación básica de ECU'],
      foto: foto('1580893022652-231ff7f2ef41'),
      alt: 'Tablero de instrumentos con pantalla de datos del vehículo',
      respaldo: 'taller.svg'
    },
    {
      icono: '🛑',
      titulo: 'Frenos y seguridad',
      texto: 'Pastillas, discos, zapatas, bombines y purga del sistema hidráulico.',
      puntos: ['Rectificado de discos', 'Cambio de líquido DOT-4', 'Revisión de ABS'],
      foto: foto('1696494561430-de087dd0bd69'),
      alt: 'Disco de freno ventilado con pinza a la vista',
      respaldo: 'camioneta.svg'
    },
    {
      icono: '🔩',
      titulo: 'Suspensión y dirección',
      texto: 'Amortiguadores, rótulas, terminales, cremallera y alineamiento computarizado.',
      puntos: ['Alineamiento y balanceo', 'Cambio de amortiguadores', 'Ajuste de cremallera'],
      foto: foto('1760836395716-7dd00b71311a'),
      alt: 'Juego de amortiguadores con resortes rojos',
      respaldo: 'herramientas.svg'
    },
    {
      icono: '❄️',
      titulo: 'Aire acondicionado',
      texto: 'Carga de gas, detección de fugas y cambio de compresor o condensador.',
      puntos: ['Carga de gas R-134a', 'Limpieza de evaporador', 'Cambio de compresor'],
      foto: foto('1599749257560-afd1853266c8'),
      alt: 'Detalle de componentes bajo el capó del vehículo',
      respaldo: 'taller.svg'
    },
    {
      icono: '🎨',
      titulo: 'Planchado y pintura',
      texto: 'Enderezado de carrocería, masillado y pintura al horno con igualación de color.',
      puntos: ['Pintura al horno', 'Pulido y abrillantado', 'Cambio de parabrisas'],
      foto: foto('1652987086612-d948b775d358'),
      alt: 'Técnico dando acabado a la carrocería de un auto rojo',
      respaldo: 'sedan.svg'
    },
    {
      icono: '🚚',
      titulo: 'Auxilio mecánico 24/7',
      texto: 'Grúa plataforma y asistencia en carretera en todo Lima Norte, a cualquier hora.',
      puntos: ['Remolque sin arrastre', 'Arranque con pasacorriente', 'Cambio de llanta en vía'],
      foto: foto('1686966933735-305bd8fe0a77'),
      alt: 'Auto cargado sobre una grúa de plataforma',
      respaldo: 'grua.svg'
    }
  ];

  /* Precios referenciales en soles, mano de obra incluida */
  const PRECIOS = [
    { n: 'Cambio de aceite y filtro', d: 'Aceite semisintético 4 L + filtro', c: 'Mantenimiento', t: '45 min', min: 120, max: 260 },
    { n: 'Mantenimiento preventivo completo', d: 'Aceite, 3 filtros, bujías y revisión de 30 puntos', c: 'Mantenimiento', t: '3 h', min: 320, max: 690 },
    { n: 'Cambio de bujías', d: 'Juego de 4, convencionales o de iridio', c: 'Mantenimiento', t: '1 h', min: 90, max: 320 },
    { n: 'Lavado de inyectores', d: 'Ultrasonido y prueba de caudal', c: 'Mantenimiento', t: '2 h', min: 180, max: 380 },
    { n: 'Cambio de líquido de frenos', d: 'DOT-4 con purga completa', c: 'Frenos', t: '1 h', min: 110, max: 190 },

    { n: 'Cambio de pastillas de freno', d: 'Eje delantero o posterior', c: 'Frenos', t: '1.5 h', min: 150, max: 420 },
    { n: 'Rectificado de discos', d: 'Por par, en torno de discos', c: 'Frenos', t: '2 h', min: 120, max: 240 },
    { n: 'Reparación de sistema ABS', d: 'Diagnóstico, sensores y módulo', c: 'Frenos', t: '3 h', min: 280, max: 950 },

    { n: 'Escaneo computarizado', d: 'Lectura de códigos e informe escrito', c: 'Diagnóstico', t: '40 min', min: 60, max: 120 },
    { n: 'Diagnóstico de motor en ruta', d: 'Datos en vivo con el vehículo en marcha', c: 'Diagnóstico', t: '1.5 h', min: 120, max: 250 },
    { n: 'Prueba de compresión de motor', d: 'Los 4 cilindros, con informe', c: 'Diagnóstico', t: '1.5 h', min: 140, max: 280 },
    { n: 'Revisión pre-compra', d: '80 puntos + escaneo + prueba de ruta', c: 'Diagnóstico', t: '2 h', min: 180, max: 320 },

    { n: 'Alineamiento y balanceo', d: 'Computarizado, 4 ruedas', c: 'Suspensión', t: '1 h', min: 80, max: 160 },
    { n: 'Cambio de amortiguadores', d: 'Por par, incluye desmontaje', c: 'Suspensión', t: '3 h', min: 260, max: 780 },
    { n: 'Cambio de rótulas y terminales', d: 'Por lado, con alineamiento', c: 'Suspensión', t: '2.5 h', min: 220, max: 560 },
    { n: 'Reparación de cremallera', d: 'Cambio de retenes y ajuste', c: 'Suspensión', t: '5 h', min: 450, max: 1200 },

    { n: 'Cambio de embrague', d: 'Kit completo: disco, plato y collarín', c: 'Motor y caja', t: '6 h', min: 650, max: 1900 },
    { n: 'Cambio de faja de distribución', d: 'Faja, tensor y bomba de agua', c: 'Motor y caja', t: '5 h', min: 480, max: 1400 },
    { n: 'Rectificación de culata', d: 'Planeado, asentado de válvulas y empaque', c: 'Motor y caja', t: '3 días', min: 900, max: 2600 },
    { n: 'Reparación general de motor', d: 'Desarme, rectificado y armado', c: 'Motor y caja', t: '7 días', min: 2200, max: 7800 },
    { n: 'Mantenimiento de caja automática', d: 'Cambio de aceite ATF y filtro', c: 'Motor y caja', t: '2.5 h', min: 380, max: 890 },

    { n: 'Cambio de alternador', d: 'Diagnóstico y montaje', c: 'Electricidad', t: '2 h', min: 180, max: 620 },
    { n: 'Reparación de arrancador', d: 'Cambio de carbones y bendix', c: 'Electricidad', t: '2.5 h', min: 160, max: 480 },
    { n: 'Diagnóstico de fuga de corriente', d: 'Rastreo de consumo con batería descargada', c: 'Electricidad', t: '2 h', min: 120, max: 260 },
    { n: 'Instalación de alarma o GPS', d: 'Con corte de motor y sirena', c: 'Electricidad', t: '3 h', min: 220, max: 560 },
    { n: 'Cambio de faros o luces LED', d: 'Por par, con regulación de altura', c: 'Electricidad', t: '1.5 h', min: 130, max: 700 },

    { n: 'Carga de gas de aire acondicionado', d: 'R-134a con detección de fugas', c: 'Aire acondicionado', t: '1.5 h', min: 150, max: 300 },
    { n: 'Limpieza de evaporador', d: 'Desmontaje de tablero y desinfección', c: 'Aire acondicionado', t: '4 h', min: 280, max: 620 },
    { n: 'Cambio de compresor de A/C', d: 'Incluye vaciado y recarga', c: 'Aire acondicionado', t: '4 h', min: 650, max: 1900 },

    { n: 'Planchado de abolladura', d: 'Por panel, sin repintado', c: 'Planchado', t: '1 día', min: 150, max: 480 },
    { n: 'Pintura al horno', d: 'Por panel, con igualación de color', c: 'Planchado', t: '2 días', min: 320, max: 890 },
    { n: 'Pulido y abrillantado completo', d: 'Tres etapas, con sellador', c: 'Planchado', t: '5 h', min: 200, max: 450 },
    { n: 'Cambio de parabrisas', d: 'Retiro, sellado y curado', c: 'Planchado', t: '3 h', min: 350, max: 1100 },

    { n: 'Auxilio en vía — arranque', d: 'Pasacorriente y revisión de batería', c: 'Auxilio', t: '30 min', min: 60, max: 120 },
    { n: 'Auxilio en vía — cambio de llanta', d: 'Con la llanta de repuesto del vehículo', c: 'Auxilio', t: '40 min', min: 70, max: 140 },
    { n: 'Remolque en grúa plataforma', d: 'Dentro de Lima Norte, hasta 20 km', c: 'Auxilio', t: '1.5 h', min: 180, max: 420 },
    { n: 'Combustible de emergencia', d: 'Entrega de 2 galones en vía', c: 'Auxilio', t: '45 min', min: 90, max: 160 }
  ];

  const HORARIOS = [
    { dia: 'Lunes',     texto: '8:00 – 19:00', abre: 8,  cierra: 19 },
    { dia: 'Martes',    texto: '8:00 – 19:00', abre: 8,  cierra: 19 },
    { dia: 'Miércoles', texto: '8:00 – 19:00', abre: 8,  cierra: 19 },
    { dia: 'Jueves',    texto: '8:00 – 19:00', abre: 8,  cierra: 19 },
    { dia: 'Viernes',   texto: '8:00 – 19:00', abre: 8,  cierra: 19 },
    { dia: 'Sábado',    texto: '8:00 – 17:00', abre: 8,  cierra: 17 },
    { dia: 'Domingo',   texto: '9:00 – 13:00', abre: 9,  cierra: 13 }
  ];

  /* Recargo aplicado al estimado según el porte del vehículo */
  const RECARGO_VEHICULO = {
    auto: 1, taxi: 1, camioneta: 1.2, pickup: 1.25, van: 1.2, camion: 1.3
  };

  const $  = (sel, raiz) => (raiz || document).querySelector(sel);
  const $$ = (sel, raiz) => Array.from((raiz || document).querySelectorAll(sel));

  /* Quien pidió menos movimiento en su sistema no recibe efectos de cursor
     ni animaciones de entrada: se le muestra todo directamente. */
  const reduccionMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ─────────────────────────────────────────────────────────
     NAVEGACIÓN
     ───────────────────────────────────────────────────────── */

  const nav = $('#nav');
  const menu = $('#navMenu');
  const btnMenu = $('#btnMenu');

  btnMenu.addEventListener('click', () => {
    const abierto = menu.classList.toggle('abierto');
    btnMenu.setAttribute('aria-expanded', String(abierto));
    btnMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
  });

  /* En móvil el menú tapa la página: al elegir destino, se cierra */
  menu.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      menu.classList.remove('abierto');
      btnMenu.setAttribute('aria-expanded', 'false');
    }
  });

  const irArriba = $('#irArriba');
  const barraProgreso = $('#progreso');

  /* El scroll dispara muy seguido: se pinta una vez por fotograma */
  let pendiente = false;
  window.addEventListener('scroll', () => {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      nav.classList.toggle('nav--fija', y > 30);
      irArriba.classList.toggle('visible', y > 700);

      const recorrible = document.documentElement.scrollHeight - window.innerHeight;
      barraProgreso.style.transform = `scaleX(${recorrible > 0 ? y / recorrible : 0})`;
      pendiente = false;
    });
  }, { passive: true });

  irArriba.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* Marca en el menú la sección visible */
  const enlacesNav = $$('#navMenu a[href^="#"]');
  const secciones = enlacesNav
    .map((a) => document.getElementById(a.getAttribute('href').slice(1)))
    .filter(Boolean);

  if ('IntersectionObserver' in window && secciones.length) {
    const vigia = new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        enlacesNav.forEach((a) => {
          a.classList.toggle('activo', a.getAttribute('href') === '#' + entrada.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secciones.forEach((s) => vigia.observe(s));
  }

  /* ─────────────────────────────────────────────────────────
     SERVICIOS
     ───────────────────────────────────────────────────────── */

  const rejillaServicios = $('#serviciosGrid');
  rejillaServicios.innerHTML = SERVICIOS.map((s, i) => `
    <article class="servicio revelar" style="--retraso:${i * 70}ms">
      <div class="servicio__foto">
        <img src="${s.foto}" alt="${s.alt}" loading="lazy" decoding="async"
             onerror="this.src='static/img/${s.respaldo}';this.classList.add('es-respaldo')">
        <span class="servicio__icono" aria-hidden="true">${s.icono}</span>
      </div>
      <div class="servicio__cuerpo">
        <h3>${s.titulo}</h3>
        <p>${s.texto}</p>
        <ul class="servicio__lista">${s.puntos.map((p) => `<li>${p}</li>`).join('')}</ul>
      </div>
    </article>
  `).join('');

  /* ─────────────────────────────────────────────────────────
     LISTA DE PRECIOS
     ───────────────────────────────────────────────────────── */

  const cuerpoPrecios = $('#cuerpoPrecios');
  const contFiltros = $('#filtrosPrecios');
  const buscador = $('#buscadorPrecios');
  const tablaVacia = $('#tablaVacia');

  const categorias = ['Todos'].concat([...new Set(PRECIOS.map((p) => p.c))]);
  let categoriaActiva = 'Todos';

  contFiltros.innerHTML = categorias.map((c, i) => `
    <button class="filtro${i === 0 ? ' activo' : ''}" role="tab"
            aria-selected="${i === 0}" data-categoria="${c}">${c}</button>
  `).join('');

  const soles = (n) => n.toLocaleString('es-PE');

  function pintarPrecios() {
    const texto = buscador.value.trim().toLowerCase();
    const filas = PRECIOS.filter((p) => {
      const porCategoria = categoriaActiva === 'Todos' || p.c === categoriaActiva;
      const porTexto = !texto ||
        (p.n + ' ' + p.d + ' ' + p.c).toLowerCase().includes(texto);
      return porCategoria && porTexto;
    });

    cuerpoPrecios.innerHTML = filas.map((p) => `
      <tr>
        <td>
          <span class="servicio-nombre">${p.n}</span>
          <span class="servicio-detalle">${p.d}</span>
        </td>
        <td><span class="pastilla">${p.c}</span></td>
        <td class="duracion">${p.t}</td>
        <td class="num"><strong>${soles(p.min)}</strong></td>
        <td class="num">${soles(p.max)}</td>
        <td class="num">
          <button class="btn-agregar${estaElegido(p.n) ? ' agregado' : ''}"
                  data-servicio="${p.n}" data-min="${p.min}" data-max="${p.max}">
            ${estaElegido(p.n) ? '✓ Agregado' : '+ Consultar'}
          </button>
        </td>
      </tr>
    `).join('');

    tablaVacia.hidden = filas.length > 0;
  }

  contFiltros.addEventListener('click', (e) => {
    const btn = e.target.closest('.filtro');
    if (!btn) return;
    categoriaActiva = btn.dataset.categoria;
    $$('.filtro', contFiltros).forEach((b) => {
      const activo = b === btn;
      b.classList.toggle('activo', activo);
      b.setAttribute('aria-selected', String(activo));
    });
    pintarPrecios();
  });

  buscador.addEventListener('input', pintarPrecios);

  /* ─────────────────────────────────────────────────────────
     SERVICIOS ELEGIDOS Y ESTIMADO
     ───────────────────────────────────────────────────────── */

  const elegidos = [];
  const contChips = $('#chipsServicios');
  const chipsVacio = $('#chipsVacio');
  const cajaEstimado = $('#estimado');
  const montoEstimado = $('#estimadoMonto');
  const notaEstimado = $('#estimadoNota');
  const tipoVehiculo = $('#tipoVehiculo');

  function estaElegido(nombre) {
    return elegidos.some((s) => s.n === nombre);
  }

  function pintarElegidos() {
    $$('.chip', contChips).forEach((c) => c.remove());

    chipsVacio.hidden = elegidos.length > 0;
    elegidos.forEach((s) => {
      const chip = document.createElement('span');
      chip.className = 'chip';
      chip.innerHTML = `${s.n}
        <button type="button" data-quitar="${s.n}" aria-label="Quitar ${s.n}">×</button>`;
      contChips.appendChild(chip);
    });

    actualizarEstimado();
  }

  function actualizarEstimado() {
    if (!elegidos.length) {
      cajaEstimado.hidden = true;
      return;
    }
    const recargo = RECARGO_VEHICULO[tipoVehiculo.value] || 1;
    const min = Math.round(elegidos.reduce((a, s) => a + s.min, 0) * recargo);
    const max = Math.round(elegidos.reduce((a, s) => a + s.max, 0) * recargo);

    cajaEstimado.hidden = false;
    montoEstimado.textContent = `S/ ${soles(min)} – ${soles(max)}`;
    notaEstimado.textContent = recargo > 1
      ? `${elegidos.length} servicio(s) · incluye recargo de ${Math.round((recargo - 1) * 100)} % por porte del vehículo. Repuestos aparte.`
      : `${elegidos.length} servicio(s) · solo mano de obra. Repuestos aparte.`;
  }

  cuerpoPrecios.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-agregar');
    if (!btn) return;
    const nombre = btn.dataset.servicio;

    if (estaElegido(nombre)) {
      quitarServicio(nombre);
    } else {
      elegidos.push({ n: nombre, min: +btn.dataset.min, max: +btn.dataset.max });
      btn.classList.add('agregado');
      btn.textContent = '✓ Agregado';
      pintarElegidos();
    }
  });

  contChips.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-quitar]');
    if (btn) quitarServicio(btn.dataset.quitar);
  });

  function quitarServicio(nombre) {
    const i = elegidos.findIndex((s) => s.n === nombre);
    if (i === -1) return;

    /* Deja terminar la animación de salida antes de repintar la lista */
    const chip = contChips.querySelector(`[data-quitar="${CSS.escape(nombre)}"]`);
    const salida = chip && chip.closest('.chip');
    elegidos.splice(i, 1);

    if (salida && !reduccionMovimiento.matches) {
      salida.classList.add('saliendo');
      setTimeout(pintarElegidos, 220);
    } else {
      pintarElegidos();
    }

    /* El botón solo existe si su fila está visible tras el filtro actual */
    const btn = cuerpoPrecios.querySelector(`.btn-agregar[data-servicio="${CSS.escape(nombre)}"]`);
    if (btn) {
      btn.classList.remove('agregado');
      btn.textContent = '+ Consultar';
    }
  }

  tipoVehiculo.addEventListener('change', actualizarEstimado);

  pintarPrecios();

  /* ─────────────────────────────────────────────────────────
     HORARIOS
     ───────────────────────────────────────────────────────── */

  const listaHorarios = $('#listaHorarios');
  const estadoHorario = $('#estadoHorario');

  const ahora = new Date();
  /* getDay(): 0 = domingo. HORARIOS empieza en lunes. */
  const indiceHoy = (ahora.getDay() + 6) % 7;

  listaHorarios.innerHTML = HORARIOS.map((h, i) => `
    <li class="${i === indiceHoy ? 'hoy' : ''}">
      <span>${h.dia}</span><span>${h.texto}</span>
    </li>
  `).join('');

  const hoy = HORARIOS[indiceHoy];
  const horaDecimal = ahora.getHours() + ahora.getMinutes() / 60;

  if (horaDecimal >= hoy.abre && horaDecimal < hoy.cierra) {
    estadoHorario.innerHTML = `<strong class="abierto">● Abierto ahora</strong> — hoy hasta las ${hoy.cierra}:00`;
  } else {
    const manana = HORARIOS[(indiceHoy + 1) % 7];
    const proximo = horaDecimal < hoy.abre
      ? `hoy desde las ${hoy.abre}:00`
      : `${manana.dia.toLowerCase()} desde las ${manana.abre}:00`;
    estadoHorario.innerHTML = `<strong class="cerrado">● Cerrado</strong> — abrimos ${proximo}`;
  }

  /* El tiempo de llegada del auxilio depende del tráfico: hora punta en Lima */
  const tiempoLlegada = $('#tiempoLlegada');
  const horaPunta = (horaDecimal >= 7 && horaDecimal < 10) || (horaDecimal >= 18 && horaDecimal < 21);
  tiempoLlegada.textContent = horaPunta ? '45 min (hora punta)' : '32 min';

  /* ─────────────────────────────────────────────────────────
     MAPA
     ───────────────────────────────────────────────────────── */

  const marcoMapa = $('#marcoMapa');
  const DESTINO = 'Ovalo+Zapallal,+Puente+Piedra,+Lima,+Peru';
  const VISTAS = {
    mapa:     `https://www.google.com/maps?q=${DESTINO}&hl=es&z=16&output=embed`,
    satelite: `https://www.google.com/maps?q=${DESTINO}&hl=es&z=17&t=k&output=embed`,
    ruta:     `https://www.google.com/maps?saddr=Lima,+Peru&daddr=${DESTINO}&hl=es&output=embed`
  };

  $$('.mapa__pestana').forEach((pestana) => {
    pestana.addEventListener('click', () => {
      $$('.mapa__pestana').forEach((p) => {
        p.classList.remove('activa');
        p.setAttribute('aria-selected', 'false');
      });
      pestana.classList.add('activa');
      pestana.setAttribute('aria-selected', 'true');
      marcoMapa.src = VISTAS[pestana.dataset.mapa];
    });
  });

  /* ─────────────────────────────────────────────────────────
     FORMULARIO DE CONSULTA
     ───────────────────────────────────────────────────────── */

  const form = $('#formConsulta');
  const estadoForm = $('#estadoForm');

  function validar() {
    let ok = true;
    $$('[required]', form).forEach((campo) => {
      const vacio = campo.type === 'checkbox' ? !campo.checked : !campo.value.trim();
      campo.setAttribute('aria-invalid', String(vacio));
      if (vacio && ok) {
        campo.focus();
        ok = false;
      }
    });
    return ok;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!validar()) {
      estadoForm.className = 'formulario__estado error';
      estadoForm.textContent = 'Completa los campos marcados para poder responderte.';
      return;
    }

    /* Demostración: no hay servidor detrás. En producción, POST a la API del taller. */
    const datos = new FormData(form);
    estadoForm.className = 'formulario__estado ok';
    estadoForm.textContent =
      `¡Gracias, ${datos.get('nombre').split(' ')[0]}! Recibimos tu consulta. ` +
      'Te escribimos al ' + datos.get('telefono') + ' dentro de las próximas 2 horas hábiles.';
    form.reset();
    elegidos.length = 0;
    pintarElegidos();
    pintarPrecios();
  });

  /* Envío alternativo: arma el mensaje con lo llenado y lo abre en WhatsApp */
  $('#btnWhatsappConsulta').addEventListener('click', () => {
    const d = new FormData(form);
    const lineas = [
      'Hola Don Carlos, quisiera una cotización.',
      '',
      `Nombre: ${d.get('nombre') || '—'}`,
      `Vehículo: ${d.get('modelo') || '—'} (${tipoVehiculo.options[tipoVehiculo.selectedIndex].text})`,
      `Kilometraje: ${d.get('kilometraje') || '—'}`,
      elegidos.length ? `Servicios: ${elegidos.map((s) => s.n).join(', ')}` : '',
      d.get('mensaje') ? `Detalle: ${d.get('mensaje')}` : ''
    ].filter(Boolean);

    window.open(
      `https://wa.me/${WHATSAPP_TALLER}?text=${encodeURIComponent(lineas.join('\n'))}`,
      '_blank',
      'noopener'
    );
  });

  /* ─────────────────────────────────────────────────────────
     ANIMACIONES DE ENTRADA
     ───────────────────────────────────────────────────────── */

  $$('.seccion__cabecera, .valor, .hito, .galeria__pieza, .contacto__tarjeta, .panel-tarjeta, .mapa, .formulario, .conocenos__foto, .tabla-envoltura, .precios__controles')
    .forEach((el) => el.classList.add('revelar'));

  /* Escalona los hermanos de una misma rejilla para que entren en cascada
     y no todos de golpe */
  const gruposEnCascada = ['.galeria', '.contacto__grid', '.linea-tiempo', '.conocenos__contenido'];
  gruposEnCascada.forEach((sel) => {
    const grupo = $(sel);
    if (!grupo) return;
    $$('.revelar', grupo).forEach((el, i) => {
      el.style.setProperty('--retraso', `${Math.min(i, 8) * 80}ms`);
    });
  });

  if ('IntersectionObserver' in window && !reduccionMovimiento.matches) {
    const observador = new IntersectionObserver((entradas, obs) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        entrada.target.classList.add('visible');
        obs.unobserve(entrada.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    $$('.revelar').forEach((el) => observador.observe(el));
  } else {
    $$('.revelar').forEach((el) => el.classList.add('visible'));
  }

  /* ─────────────────────────────────────────────────────────
     EFECTOS DE CURSOR
     ───────────────────────────────────────────────────────── */

  if (!reduccionMovimiento.matches && window.matchMedia('(hover: hover)').matches) {

    /* Inclinación 3D: la tarjeta se orienta hacia donde está el cursor */
    $$('.galeria__pieza, .servicio').forEach((tarjeta) => {
      let cuadro = null;

      tarjeta.addEventListener('pointerenter', () => { cuadro = tarjeta.getBoundingClientRect(); });

      tarjeta.addEventListener('pointermove', (e) => {
        if (!cuadro) cuadro = tarjeta.getBoundingClientRect();
        const x = (e.clientX - cuadro.left) / cuadro.width - 0.5;
        const y = (e.clientY - cuadro.top) / cuadro.height - 0.5;
        tarjeta.style.transform =
          `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-8px)`;
      });

      tarjeta.addEventListener('pointerleave', () => {
        cuadro = null;
        tarjeta.style.transform = '';
      });
    });

    /* Parallax suave del hero: el fondo y la foto se mueven en sentidos
       opuestos, con seguimiento amortiguado para que no se sienta brusco */
    const hero = $('#inicio');
    const fotoHero = $('.hero__foto');
    const brillos = $$('.hero__brillo');
    let destinoX = 0, destinoY = 0, actualX = 0, actualY = 0, animando = false;

    function seguir() {
      actualX += (destinoX - actualX) * 0.08;
      actualY += (destinoY - actualY) * 0.08;

      if (fotoHero) {
        fotoHero.style.transform =
          `rotate(-1.4deg) translate3d(${(actualX * 14).toFixed(2)}px, ${(actualY * 14).toFixed(2)}px, 0)`;
      }
      brillos.forEach((b, i) => {
        const f = i === 0 ? -26 : 18;
        b.style.transform = `translate3d(${(actualX * f).toFixed(2)}px, ${(actualY * f).toFixed(2)}px, 0)`;
      });

      if (Math.abs(destinoX - actualX) > 0.001 || Math.abs(destinoY - actualY) > 0.001) {
        requestAnimationFrame(seguir);
      } else {
        animando = false;
      }
    }

    hero.addEventListener('pointermove', (e) => {
      const c = hero.getBoundingClientRect();
      destinoX = (e.clientX - c.left) / c.width - 0.5;
      destinoY = (e.clientY - c.top) / c.height - 0.5;
      if (!animando) { animando = true; requestAnimationFrame(seguir); }
    });

    hero.addEventListener('pointerleave', () => {
      destinoX = 0; destinoY = 0;
      if (!animando) { animando = true; requestAnimationFrame(seguir); }
    });
  }

  /* Contadores de las cifras del hero */
  const cifras = $$('[data-contador]');
  function animarCifra(el) {
    const destino = +el.dataset.contador;
    const sufijo = el.dataset.sufijo || '';
    const duracion = 1400;
    const inicio = performance.now();

    function paso(t) {
      const avance = Math.min((t - inicio) / duracion, 1);
      /* easeOutCubic: arranca rápido y frena, se lee mejor que lineal */
      const suave = 1 - Math.pow(1 - avance, 3);
      el.textContent = Math.round(destino * suave).toLocaleString('es-PE') + sufijo;
      if (avance < 1) requestAnimationFrame(paso);
    }
    requestAnimationFrame(paso);
  }

  if ('IntersectionObserver' in window && cifras.length) {
    const obsCifras = new IntersectionObserver((entradas, obs) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        animarCifra(entrada.target);
        obs.unobserve(entrada.target);
      });
    }, { threshold: 0.5 });
    cifras.forEach((c) => obsCifras.observe(c));
  } else {
    cifras.forEach((c) => { c.textContent = (+c.dataset.contador).toLocaleString('es-PE') + (c.dataset.sufijo || ''); });
  }

  $('#anio').textContent = new Date().getFullYear();
})();
