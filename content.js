// content.js

// 19.10.2024




//Inicialización de Constantes

const btnClose = document.createElement('button');
const loader = document.createElement('div');
const textoTooltip = document.createElement('span');
const urlServidor = 'http://localhost:3000';
const cantidad = 40;
const cantNotif = 7;
const cantNotifFilasColumnas = 23;
const emails = false;
const cantTotal1 = 6;
const cantTotal2 = 12;
const rojosNum = [
  0, 1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36,
];
const negrosNum = [
  0, 2, 4, 6, 8, 10, 11, 13, 15, 17, 20, 22, 24, 26, 28, 29, 31, 33, 35,
];
const fila1 = [3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36];
const fila2 = [2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32, 35];
const fila3 = [1, 4, 7, 10, 13, 16, 19, 22, 25, 28, 31, 34];

//Inicialización de variables
let enviarDatos = true;
let totalNumeros = [];
let dataNumbers = [];
let start = false;
let nameRoullete;
let fecha = new Date();
let validacionMinuto, countMint;

//Data Email
const dataInit = dataEmails.hackrouletteProject.dataInit;
const serviceID = dataEmails.hackrouletteProject.serviceID;
const templateID = dataEmails.hackrouletteProject.templateID;

function inicio() {
  console.log(`Start - ${fecha.toLocaleTimeString()}`);
  emailjs.init(dataInit);

  Notification.requestPermission().then((result) => {
    console.log("Permiso: " + result);
  });

  setInterval(() => {
    try {
      if (document.getElementsByClassName("account-panel__section")[1]) {
        let item1 = document.getElementsByClassName("account-panel__section")[1]
          .children[0].innerHTML;
        let item2 = parseFloat(document.getElementsByClassName("account-panel__section")[1]
          .children[1].innerHTML.replace('$&nbsp;', ''));

        if (item1 == "Apuesta" && item2 > 0) {
          new Notification(nameRoullete, {
            body: "20 minutos de juego sin refrescar.",
          });
        } else {
          cargarLocalStorage('NO', (bet = "active"));
          location.reload();
        }
      }
    } catch (error) {
      cargarLocalStorage('NO', (bet = "active"));
      new Notification(nameRoullete, {
        silent: true,
        body: error.message,
      });
      location.reload();
    }
  }, 1200000);

  validacionMinuto = setInterval(() => {
    try {
      validacion();
    } catch (error) {
      cargarLocalStorage('NO', (bet = "active"));
      new Notification(nameRoullete, {
        silent: true,
        body: error.message,
      });
      location.reload();
    }
  }, 60000);

  setTimeout(() => {
    try {
      //Clic automatico para abrir el contenedor principal
      if (document.getElementsByClassName("sidebar-buttons")[0]) {
        //Nombre de la ruleta
        nameRoullete =
          "R- " +
          document.getElementsByClassName("header__table-info")[0]
            .firstElementChild.querySelector('span').textContent;

        document
          .getElementsByClassName("sidebar-buttons")[0]
          .children[4].click();

        lanzarApp();
      } else {
        if (document.getElementsByClassName("lobby-categories__panel")[0]) {
          arranque();

          new Notification("💀 Error", {
            silent: true,
            body: "App No Iniciada"
          });
        } else {
          validacion();
        }
      }
    } catch (error) {
      cargarLocalStorage('NO', (bet = "active"));
      new Notification(nameRoullete, {
        silent: true,
        body: error.message,
      });
      location.reload();
    }
  }, 20000);
}

function lanzarApp() {
  setTimeout(() => {
    if (document.querySelectorAll(".modal-body__content")[0]) {
      if (document.getElementsByClassName("lobby-category-item__icon")[3]) {
        arranque();
      }
      app();
    } else {
      cargarLocalStorage('NO', (bet = "active"));
      location.reload();
    }
  }, 4000);
}

function app() {
  try {
    if (document.querySelectorAll(".modal-body__content")[0]) {
      //Contenedor padre
      let containerNumbers = document
        .querySelectorAll(".modal-body__content")[0]
        .querySelectorAll(".common-scroll__scroll-view-child")[0].firstChild;

      validacionLocalStorage();

      //Señal para indicar que la extensión se inicio correctamente
      botonCLose();
      cargarLocalStorage('SI', (bet = "active"));
      console.log("Aplicación Iniciada " + nameRoullete);
      start = true;

      tiempoDeJuego();

      let observer = new MutationObserver(function (mutations) {
        mutations.forEach(function (mutation) {
          if (mutation.addedNodes.length) {
            dataNumbers = [];

            for (let i = 0; i < cantidad; i++) {
              dataNumbers.push(
                parseInt(containerNumbers.children[i].children[0].textContent)
              );
            }

            cargarLocalStorage('SI', (bet = "active"));

            console.log(dataNumbers);

            apuestaRojos();
            apuestaNegros();
            apuestaImpares();
            apuestaPares();
            apuestaPrimerMitad();
            apuestaSegundaMitad();
            apuestaPrimeraFila();
            apuestaSegundaFila();
            apuestaTerceraFila();
            apuestaPrimeraColumna();
            apuestaSegundaColumna();
            apuestaTerceraColumna();

            cargarTodosLosNumeros();

            getRojos();
            getNegros();
            getImpares();
            getPares();
            getPrimerasMitades();
            getSegundasMitades();

            getFila1();
            getFila2();
            getFila3();
            getColumna1();
            getColumna2();
            getColumna3();

            let datos = JSON.parse(localStorage.getItem(nameRoullete));

            validarServidor(datos);

            start = true;
          }
        });
      });

      observer.observe(containerNumbers, {
        childList: true,
        attributes: true,
      });
    } else {
      cargarLocalStorage('NO', (bet = "active"));
      location.reload();
    }
  } catch (error) {
    cargarLocalStorage('NO', (bet = "active"));
    new Notification(nameRoullete, {
      silent: true,
      body: error.message,
    });

    // localStorage.setItem(`error - ${nameRoullete}`, `Hora - ${fecha.toLocaleTimeString()} / ${error}`);
    location.reload();
  }
}

function validacion() {
  // if (document.getElementsByClassName("session-modals")[0])
  //   document
  //     .getElementsByClassName("session-modals")[0]
  //     .firstChild.children[1].children[2].firstChild.click();

  if (document.getElementsByClassName("sidebar-buttons")[0]) {
    //Nombre de la ruleta
    nameRoullete =
      "R- " +
      document.getElementsByClassName("header__table-info")[0]
        .firstElementChild.querySelector('span').textContent

    if (document.querySelectorAll(".modal-body__content")[0]) {
      if (start) {
        start = false;
        document.getElementsByClassName("video-player__wrapper")[0].click();
        console.log(nameRoullete);
      } else {
        location.reload();
      }
    } else
      document.getElementsByClassName("sidebar-buttons")[0].children[4].click();
  } else {
    if (document.querySelector('div[class*="horizontal-auto-scroll__wrapper"]')) {
      arranque();
    } else {
      //cargarLocalStorage('NO', (bet = "active"));
      if (document.getElementsByClassName('default-modal-wrapper--f5anj')[0]) {
        document.getElementsByClassName('default-modal-wrapper--f5anj')[0].children[2].firstElementChild.click();
      } else {
        location.reload();
      }
    }
  }
}

function arranque() {
  try {
    // if (document.getElementsByClassName("session-modals")[0])
    //   document
    //     .getElementsByClassName("session-modals")[0]
    //     .firstChild.children[1].children[2].firstChild.click();

    if (document.querySelector('div[class*="horizontal-auto-scroll__wrapper"]')) {
      setTimeout(() => {
        document.querySelector('div[class*="horizontal-auto-scroll__wrapper"]').children[3].firstChild.click();
      }, 3000);

      setTimeout(() => {
        if (document.getElementsByClassName("common-scroll__scroll-view")[0]) {
          dataRoulletes.forEach((roullete) => {
            let containerInicio = [
              ...document.querySelector('div[class*="tables-grid__items"]').children
            ];

            containerInicio.forEach((item) => {
              console.log(item.querySelector('div[class*="table-footer__name"]').textContent);
              if (item.querySelector('div[class*="table-footer__name"]').textContent == roullete) {
                if (
                  item.querySelector('div[class*="table__top-right-content"]').firstChild.children.length > 1
                )
                  return;
                else item.firstChild.firstChild.click();
              }
            });
          });
        } else {
          arranque();
        }
      }, 3000);
    }
  } catch (error) {
    cargarLocalStorage('NO', (bet = "active"));
    new Notification(nameRoullete, {
      silent: true,
      body: error.message,
    });
  }
}

inicio();

// document.getElementsByClassName('with-size-wrapper')[1].firstChild.firstChild.children[13].getBoundingClientRect()
