// scripts/funciones.js

let ceroMin, ceroSeg, arrDatos;

function sendNotification(bet, count) {
  new Notification(count + " " + bet, {
    body: nameRoullete,
  });
}

function tiempoDeJuego() {
  let min = 0;
  let seg = 0;

  try {
    temporizadorJuego = setInterval(() => {
      seg++;

      if (seg == 60) {
        min++;
        seg = 0;

        validacionLocalStorage();

        let dataStorage = JSON.parse(
          localStorage.getItem(nameRoullete)
        );

        dataStorage.tiempo++;

        localStorage.setItem(
          nameRoullete,
          JSON.stringify(dataStorage)
        );
      }
    }, 1000);
  } catch (error) {
    new Notification(`${fecha.toLocaleTimeString} - ${nameRoullete}`, {
      silent: true,
      body: error.message,
    });
  }
}

function cargarTodosLosNumeros() {
  try {
    totalNumeros = [];

    arrDatos = [...document.getElementsByClassName('common-scroll__scroll-view-child')[1].firstChild.children];

    arrDatos.forEach(dato => {
      totalNumeros.push(parseInt(dato.textContent));
    });
  } catch (error) {
    console.log(error);
  }
}

function cargarLocalStorage(count, bet) {
  validacionLocalStorage();

  let dataStorage = JSON.parse(localStorage.getItem(nameRoullete));

  if (bet == 'active') {
    dataStorage[bet] = count;
  } else {
    if (dataStorage[bet] < count) {
      dataStorage[bet] = count;
    }
  }

  localStorage.setItem(nameRoullete, JSON.stringify(dataStorage));
  validarServidor(dataStorage, bet);
}

function validarServidor(datos, bet) {

  if (!enviarDatos) return;

  fetch('http://localhost:3000/')
    .then(response => {
      if (!response.ok) {
        //throw new Error(`R- Error al conectarse al servidor. Código de estado: ${response.status}`);
        btnClose.style.display = 'block';
        textoTooltip.style.display = 'none';
        loader.style.display = 'none';
        console.log(`R- Error al conectarse al servidor. Código de estado: ${response.status}`);
      } else {
        guardarDatosJson(datos, bet);
      }
    })
    .catch(error => {
      enviarDatos = false;
      btnClose.style.display = 'block';
      textoTooltip.style.display = 'none';
      loader.style.display = 'none';
      console.log(`R- Error de conexión al servidor: ${error.message}`);
    });
}

function guardarDatosJson(datos, bet) {

  if (datos.nameRoullete == null) return;

  fetch('http://localhost:3000/guardarDatos', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(datos),
  })
    .then(response => response.text())
    .then(data => {
      btnClose.style.display = 'block';
      textoTooltip.style.display = 'none';
      loader.style.display = 'none';
      console.log(`Respuesta del servidor: ${data}`);

      // if (bet == 'active' && datos[bet] == 'NO') {
      //   btnClose.style.display = 'block';
      //   textoTooltip.style.display = 'none';
      //   loader.style.display = 'none';
      //   console.log(`Respuesta del servidor: ${data}`);
      // } else {
      //   console.log(`Respuesta del servidor: ${data}`);
      // }
      //data.substr(18, data.length)
    })
    .catch(error => {
      btnClose.style.display = 'block';
      textoTooltip.style.display = 'none';
      loader.style.display = 'none';
      console.log(`Error al comunicarse con el servidor: ${error}`);
    });
}

function validacionLocalStorage() {
  if (!localStorage.getItem(nameRoullete)) {
    let dataStorage = {
      nameRoullete: nameRoullete,
      active: 'NO',
      tiempo: 0,
      color_Rojo: 0,
      color_Negro: 0,
      par_No: 0,
      par_Si: 0,
      mitad_1: 0,
      mitad_2: 0,
      _fila_1: 0,
      _fila_2: 0,
      _fila_3: 0,
      _columna_1: 0,
      _columna_2: 0,
      _columna_3: 0,
      totales1: {
        color_Rojo: {},
        color_Negro: {},
        par_No: {},
        par_Si: {},
        mitad_1: {},
        mitad_2: {},
        _fila_1: {},
        _fila_2: {},
        _fila_3: {},
        _columna_1: {},
        _columna_2: {},
        _columna_3: {},
      },
      totales2: {
        color_Rojo: 0,
        color_Negro: 0,
        par_No: 0,
        par_Si: 0,
        mitad_1: 0,
        mitad_2: 0,
        _fila_1: 0,
        _fila_2: 0,
        _fila_3: 0,
        _columna_1: 0,
        _columna_2: 0,
        _columna_3: 0,
        totales: {
          color_Rojo: {},
          color_Negro: {},
          par_No: {},
          par_Si: {},
          mitad_1: {},
          mitad_2: {},
          _fila_1: {},
          _fila_2: {},
          _fila_3: {},
          _columna_1: {},
          _columna_2: {},
          _columna_3: {},
        },
      },
    };

    localStorage.setItem(nameRoullete, JSON.stringify(dataStorage));
  }
}

function botonCLose() {
  btnClose.id = 'botonFlotante';
  btnClose.textContent = 'Close';

  // Estilos al botón
  btnClose.style.position = 'fixed';
  btnClose.style.top = '10px';
  btnClose.style.right = '10px';
  btnClose.style.padding = '10px';
  btnClose.style.backgroundColor = '#007bff';
  btnClose.style.color = '#fff';
  btnClose.style.border = 'none';
  btnClose.style.borderRadius = '5px';
  btnClose.style.cursor = 'pointer';

  textoTooltip.textContent = ` ${nameRoullete}`;
  textoTooltip.style.display = 'none';

  btnClose.appendChild(textoTooltip);

  loader.id = 'loader';
  loader.textContent = 'Guardando la información...';
  loader.style.color = 'white';
  loader.style.position = 'absolute';
  loader.style.top = '30px';
  loader.style.right = '10px';
  loader.style.width = 'auto';
  //loader.style.height = '100%';
  loader.style.display = 'none';

  document.body.appendChild(loader);

  document.body.appendChild(btnClose);

  btnClose.addEventListener('mouseover', function () {
    textoTooltip.style.display = 'inline';
  });

  btnClose.addEventListener('mouseout', function () {
    textoTooltip.style.display = 'none';
  });

  btnClose.addEventListener('click', function () {
    let datos = JSON.parse(localStorage.getItem(nameRoullete));

    btnClose.style.display = 'none';
    textoTooltip.style.display = 'none';
    loader.style.display = 'block';

    //cargarLocalStorage('NO', (bet = "active"));
    guardarDatosJson(datos, '');
  });
}