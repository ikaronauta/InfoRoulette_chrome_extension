// scripts/apuestas.jss

function apuestaRojos() {
  try {
    let count = 0;
    let acumulador = 0;
    let datos = JSON.parse(localStorage.getItem(nameRoullete));

    let rojo1 = rojosNum.indexOf(dataNumbers[0]) != -1 ? true : false;
    let rojo2 = rojosNum.indexOf(dataNumbers[1]) != -1 ? true : false;

    if (!rojo1 && rojo2) {
      for (let a = 1; a < cantidad; a++) {
        if (
          rojosNum.indexOf(dataNumbers[a]) != -1 &&
          rojosNum.indexOf(dataNumbers[a + 1]) != -1
        ) {
          acumulador++;
        } else {
          if (acumulador > 0) {
            if (datos.totales1.color_Rojo.hasOwnProperty(acumulador))
              datos.totales1.color_Rojo[acumulador]++;
            else
              datos.totales1.color_Rojo[acumulador] = 1;
          }
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
          break;
        }
      }
    }

    for (let i = 1; i < cantidad; i++) {
      if (
        rojosNum.indexOf(dataNumbers[i]) != -1 &&
        rojosNum.indexOf(dataNumbers[i - 1]) != -1
      ) {
        count++;
      } else {
        if (count > datos.color_Rojo) {
          datos.color_Rojo++;
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        if (count >= cantNotif) {
          sendNotification((bet = "color_Rojo"), count);
        }

        return;
      }
    }
  } catch (error) {
    new Notification(`${fecha.toLocaleTimeString} - ${nameRoullete}`, {
      silent: true,
      body: error.message,
    });
  }
}

function apuestaNegros() {
  try {
    let count = 0;
    let acumulador = 0;
    let datos = JSON.parse(localStorage.getItem(nameRoullete));

    let negro1 = negrosNum.indexOf(dataNumbers[0]) != -1 ? true : false;
    let negro2 = negrosNum.indexOf(dataNumbers[1]) != -1 ? true : false;

    if (!negro1 && negro2) {
      for (let a = 1; a < cantidad; a++) {
        if (
          negrosNum.indexOf(dataNumbers[a]) != -1 &&
          negrosNum.indexOf(dataNumbers[a + 1]) != -1
        ) {
          acumulador++;
        } else {
          if (acumulador > 0) {
            if (datos.totales1.color_Negro.hasOwnProperty(acumulador))
              datos.totales1.color_Negro[acumulador]++;
            else
              datos.totales1.color_Negro[acumulador] = 1;
          }
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
          break;
        }
      }
    }

    for (let i = 1; i < cantidad; i++) {
      if (
        negrosNum.indexOf(dataNumbers[i]) != -1 &&
        negrosNum.indexOf(dataNumbers[i - 1]) != -1
      ) {
        count++;
      } else {
        if (count > datos.color_Negro) {
          datos.color_Negro++;
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }
        if (count >= cantNotif) {
          sendNotification((bet = "color_Negro"), count);
        }

        return;
      }
    }
  } catch (error) {
    new Notification(`${fecha.toLocaleTimeString} - ${nameRoullete}`, {
      silent: true,
      body: error.message,
    });
  }
}

function apuestaImpares() {
  try {
    let count = 0;
    let acumulador = 0;
    let datos = JSON.parse(localStorage.getItem(nameRoullete));

    let impar1 = (dataNumbers[0] % 2 == 1 || dataNumbers[0] == 0) ? true : false;
    let impar2 = (dataNumbers[1] % 2 == 1 || dataNumbers[1] == 0) ? true : false;

    if (!impar1 && impar2) {
      for (let a = 1; a < cantidad; a++) {
        if (
          (dataNumbers[a] % 2 == 1 || dataNumbers[a] == 0) &&
          (dataNumbers[a + 1] % 2 == 1 || dataNumbers[a + 1] == 0)
        ) {
          acumulador++;
        } else {
          if (acumulador > 0) {
            if (datos.totales1.par_No.hasOwnProperty(acumulador))
              datos.totales1.par_No[acumulador]++;
            else
              datos.totales1.par_No[acumulador] = 1;
          }
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
          break;
        }
      }
    }

    for (let i = 1; i < cantidad; i++) {
      if (
        (dataNumbers[i] % 2 == 1 || dataNumbers[i] == 0) &&
        (dataNumbers[i - 1] % 2 == 1 || dataNumbers[i - 1] == 0)
      ) {
        count++;
      } else {
        if (count > datos.par_No) {
          datos.par_No++;
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        if (count >= cantNotif) {
          sendNotification((bet = "par_No"), count);
        }

        return;
      }
    }
  } catch (error) {
    new Notification(`${fecha.toLocaleTimeString} - ${nameRoullete}`, {
      silent: true,
      body: error.message,
    });
  }
}

function apuestaPares() {
  try {
    let count = 0;
    let acumulador = 0;
    let datos = JSON.parse(localStorage.getItem(nameRoullete));

    let par1 = (dataNumbers[0] % 2 == 0 || dataNumbers[0] == 0) ? true : false;
    let par2 = (dataNumbers[1] % 2 == 0 || dataNumbers[1] == 0) ? true : false;

    if (!par1 && par2) {
      for (let a = 1; a < cantidad; a++) {
        if (
          (dataNumbers[a] % 2 == 0 || dataNumbers[a] == 0) &&
          (dataNumbers[a + 1] % 2 == 0 || dataNumbers[a + 1] == 0)
        ) {
          acumulador++;
        } else {
          if (acumulador > 0) {
            if (datos.totales1.par_Si.hasOwnProperty(acumulador))
              datos.totales1.par_Si[acumulador]++;
            else
              datos.totales1.par_Si[acumulador] = 1;
          }
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
          break;
        }
      }
    }

    for (let i = 1; i < cantidad; i++) {
      if (
        (dataNumbers[i] % 2 == 0 || dataNumbers[i] == 0) &&
        (dataNumbers[i - 1] % 2 == 0 || dataNumbers[i - 1] == 0)
      ) {
        count++;
      } else {
        if (count > datos.par_Si) {
          datos.par_Si++;
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        if (count >= cantNotif) {
          sendNotification((bet = "par_Si"), count);
        }

        return;
      }
    }
  } catch (error) {
    new Notification(`${fecha.toLocaleTimeString} - ${nameRoullete}`, {
      silent: true,
      body: error.message,
    });
  }
}

function apuestaPrimerMitad() {
  try {
    let count = 0;
    let acumulador = 0;
    let datos = JSON.parse(localStorage.getItem(nameRoullete));

    let mitadPri1 = dataNumbers[0] <= 18 ? true : false;
    let mitadPri2 = dataNumbers[1] <= 18 ? true : false;

    if (!mitadPri1 && mitadPri2) {
      for (let a = 1; a < cantidad; a++) {
        if (dataNumbers[a] <= 18 && dataNumbers[a + 1] <= 18) {
          acumulador++;
        } else {
          if (acumulador > 0) {
            if (datos.totales1.mitad_1.hasOwnProperty(acumulador))
              datos.totales1.mitad_1[acumulador]++;
            else
              datos.totales1.mitad_1[acumulador] = 1;
          }
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
          break;
        }
      }
    }

    for (let i = 1; i < cantidad; i++) {
      if (dataNumbers[i] <= 18 && dataNumbers[i - 1] <= 18) {
        count++;
      } else {
        if (count > datos.mitad_1) {
          datos.mitad_1++;
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        if (count >= cantNotif) {
          sendNotification((bet = "mitad_1"), count);
        }

        return;
      }
    }
  } catch (error) {
    new Notification(`${fecha.toLocaleTimeString} - ${nameRoullete}`, {
      silent: true,
      body: error.message,
    });
  }
}

function apuestaSegundaMitad() {
  try {
    let count = 0;
    let acumulador = 0;
    let datos = JSON.parse(localStorage.getItem(nameRoullete));

    let mitadSec1 = (dataNumbers[0] > 18 || dataNumbers[0] == 0) ? true : false;
    let mitadSec2 = (dataNumbers[1] > 18 || dataNumbers[1] == 0) ? true : false;

    if (!mitadSec1 && mitadSec2) {
      for (let a = 1; a < cantidad; a++) {
        if (
          (dataNumbers[a] > 18 || dataNumbers[a] == 0) &&
          (dataNumbers[a + 1] > 18 || dataNumbers[a + 1] == 0)
        ) {
          acumulador++;
        } else {
          if (acumulador > 0) {
            if (datos.totales1.mitad_2.hasOwnProperty(acumulador))
              datos.totales1.mitad_2[acumulador]++;
            else
              datos.totales1.mitad_2[acumulador] = 1;
          }
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
          break;
        }
      }
    }

    for (let i = 1; i < cantidad; i++) {
      if (
        (dataNumbers[i] > 18 || dataNumbers[i] == 0) &&
        (dataNumbers[i - 1] > 18 || dataNumbers[i - 1] == 0)
      ) {
        count++;
      } else {
        if (count > datos.mitad_2) {
          datos.mitad_2++;
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        if (count >= cantNotif) {
          sendNotification((bet = "mitad_2"), count);
        }

        return;
      }
    }
  } catch (error) {
    new Notification(`${fecha.toLocaleTimeString} - ${nameRoullete}`, {
      silent: true,
      body: error.message,
    });
  }
}

function apuestaPrimeraFila() {
  try {
    let count = 0;
    let acumulador = 0;
    let datos = JSON.parse(localStorage.getItem(nameRoullete));

    let filaPri1 = (fila1.indexOf(dataNumbers[0]) == -1) ? true : false;
    let filaPri2 = (fila1.indexOf(dataNumbers[1]) == -1) ? true : false;

    if (!filaPri1 && filaPri2) {
      for (let a = 1; a < cantidad; a++) {
        if (fila1.indexOf(dataNumbers[a]) == -1) {
          acumulador++;
        } else {
          if (acumulador > 0) {
            if (datos.totales1._fila_1.hasOwnProperty(acumulador))
              datos.totales1._fila_1[acumulador]++;
            else
              datos.totales1._fila_1[acumulador] = 1;
          }
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
          break;
        }
      }
    }

    for (let i = 0; i < cantidad; i++) {
      if (fila1.indexOf(dataNumbers[i]) == -1) {
        count++;
      } else {
        if (count > datos._fila_1) {
          datos._fila_1++;
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        if (count >= cantNotifFilasColumnas) {
          sendNotification((bet = "_fila_1"), count);
        }

        return;
      }
    }
  } catch (error) {
    new Notification(`${fecha.toLocaleTimeString} - ${nameRoullete}`, {
      silent: true,
      body: error.message,
    });
  }
}

function apuestaSegundaFila() {
  try {
    let count = 0;
    let acumulador = 0;
    let datos = JSON.parse(localStorage.getItem(nameRoullete));

    let filaSec1 = (fila2.indexOf(dataNumbers[0]) == -1) ? true : false;
    let filaSec2 = (fila2.indexOf(dataNumbers[1]) == -1) ? true : false;

    if (!filaSec1 && filaSec2) {
      for (let a = 1; a < cantidad; a++) {
        if (fila2.indexOf(dataNumbers[a]) == -1) {
          acumulador++;
        } else {
          if (acumulador > 0) {
            if (datos.totales1._fila_2.hasOwnProperty(acumulador))
              datos.totales1._fila_2[acumulador]++;
            else
              datos.totales1._fila_2[acumulador] = 1;
          }
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
          break;
        }
      }
    }

    for (let i = 0; i < cantidad; i++) {
      if (fila2.indexOf(dataNumbers[i]) == -1) {
        count++;
      } else {
        if (count > datos._fila_2) {
          datos._fila_2++;
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        if (count >= cantNotifFilasColumnas) {
          sendNotification((bet = "_fila_2"), count);
        }

        return;
      }
    }
  } catch (error) {
    new Notification(`${fecha.toLocaleTimeString} - ${nameRoullete}`, {
      silent: true,
      body: error.message,
    });
  }
}

function apuestaTerceraFila() {
  try {
    let count = 0;
    let acumulador = 0;
    let datos = JSON.parse(localStorage.getItem(nameRoullete));

    let filaTer1 = (fila3.indexOf(dataNumbers[0]) == -1) ? true : false;
    let filaTer2 = (fila3.indexOf(dataNumbers[1]) == -1) ? true : false;

    if (!filaTer1 && filaTer2) {
      for (let a = 1; a < cantidad; a++) {
        if (fila3.indexOf(dataNumbers[a]) == -1) {
          acumulador++;
        } else {
          if (acumulador > 0) {
            if (datos.totales1._fila_3.hasOwnProperty(acumulador))
              datos.totales1._fila_3[acumulador]++;
            else
              datos.totales1._fila_3[acumulador] = 1;
          }
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
          break;
        }
      }
    }

    for (let i = 0; i < cantidad; i++) {
      if (fila3.indexOf(dataNumbers[i]) == -1) {
        count++;
      } else {
        if (count > datos._fila_3) {
          datos._fila_3++;
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        if (count >= cantNotifFilasColumnas) {
          sendNotification((bet = "_fila_3"), count);
        }

        return;
      }
    }
  } catch (error) {
    new Notification(`${fecha.toLocaleTimeString} - ${nameRoullete}`, {
      silent: true,
      body: error.message,
    });
  }
}

function apuestaPrimeraColumna() {
  try {
    let count = 0;
    let acumulador = 0;
    let datos = JSON.parse(localStorage.getItem(nameRoullete));

    let columnaPri1 = (dataNumbers[0] >= 13 && dataNumbers[0] <= 36) ? true : false;
    let columnaPri2 = (dataNumbers[1] >= 13 && dataNumbers[1] <= 36) ? true : false;

    if (!columnaPri1 && columnaPri2) {
      for (let a = 1; a < cantidad; a++) {
        if ((dataNumbers[a] >= 13 && dataNumbers[a] <= 36)) {
          acumulador++;
        } else {
          if (acumulador > 0) {
            if (datos.totales1._columna_1.hasOwnProperty(acumulador))
              datos.totales1._columna_1[acumulador]++;
            else
              datos.totales1._columna_1[acumulador] = 1;
          }
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
          break;
        }
      }
    }

    for (let i = 0; i < cantidad; i++) {
      if (dataNumbers[i] >= 13 && dataNumbers[i] <= 36) {
        count++;
      } else {
        if (count > datos._columna_1) {
          datos._columna_1++;
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        if (count >= cantNotifFilasColumnas) {
          sendNotification((bet = "_columna_1"), count);
        }

        return;
      }
    }
  } catch (error) {
    new Notification(`${fecha.toLocaleTimeString} - ${nameRoullete}`, {
      silent: true,
      body: error.message,
    });
  }
}

function apuestaSegundaColumna() {
  try {
    let count = 0;
    let acumulador = 0;
    let datos = JSON.parse(localStorage.getItem(nameRoullete));

    let columnaSec1 = ((totalNumeros[0] >= 1 && totalNumeros[0] <= 12) || (totalNumeros[0] >= 25 && totalNumeros[0] <= 36)) ? true : false;
    let columnaSec2 = ((totalNumeros[1] >= 1 && totalNumeros[1] <= 12) || (totalNumeros[1] >= 25 && totalNumeros[1] <= 36)) ? true : false;

    if (!columnaSec1 && columnaSec2) {
      for (let a = 1; a < cantidad; a++) {
        if (
          (totalNumeros[a] >= 1 && totalNumeros[a] <= 12) ||
          (totalNumeros[a] >= 25 && totalNumeros[a] <= 36)
        ) {
          acumulador++;
        } else {
          if (acumulador > 0) {
            if (datos.totales1._columna_2.hasOwnProperty(acumulador))
              datos.totales1._columna_2[acumulador]++;
            else
              datos.totales1._columna_2[acumulador] = 1;
          }
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
          break;
        }
      }
    }

    for (let i = 0; i < cantidad; i++) {
      if (
        (totalNumeros[i] >= 1 && totalNumeros[i] <= 12) ||
        (totalNumeros[i] >= 25 && totalNumeros[i] <= 36)
      ) {
        count++;
      } else {
        if (count > datos._columna_2) {
          datos._columna_2++;
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        if (count >= cantNotifFilasColumnas) {
          sendNotification((bet = "_columna_2"), count);
        }

        return;
      }
    }
  } catch (error) {
    new Notification(`${fecha.toLocaleTimeString} - ${nameRoullete}`, {
      silent: true,
      body: error.message,
    });
  }
}

function apuestaTerceraColumna() {
  try {
    let count = 0;
    let acumulador = 0;
    let datos = JSON.parse(localStorage.getItem(nameRoullete));

    let columnaTer1 = (totalNumeros[0] >= 1 && totalNumeros[0] <= 24) ? true : false;
    let columnaTer2 = (totalNumeros[1] >= 1 && totalNumeros[1] <= 24) ? true : false;

    if (!columnaTer1 && columnaTer2) {
      for (let a = 1; a < cantidad; a++) {
        if ((totalNumeros[a] >= 1 && totalNumeros[a] <= 24)) {
          acumulador++;
        } else {
          if (acumulador > 0) {
            if (datos.totales1._columna_3.hasOwnProperty(acumulador))
              datos.totales1._columna_3[acumulador]++;
            else
              datos.totales1._columna_3[acumulador] = 1;
          }
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
          break;
        }
      }
    }

    for (let i = 0; i < cantidad; i++) {
      if ((totalNumeros[i] >= 1 && totalNumeros[i] <= 24)) {
        count++;
      } else {
        if (count > datos._columna_3) {
          datos._columna_3++;
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        if (count >= cantNotifFilasColumnas) {
          sendNotification((bet = "_columna_3"), count);
        }

        return;
      }
    }
  } catch (error) {
    new Notification(`${fecha.toLocaleTimeString} - ${nameRoullete}`, {
      silent: true,
      body: error.message,
    });
  }
}

//**
//Ultimos 500
///***

function getRojos() {
  try {
    let repeticiones = 0;
    let datos = JSON.parse(localStorage.getItem(nameRoullete));

    datos.totales2.totales.color_Rojo = {};

    for (let i = 1; i < totalNumeros.length; i++) {
      if (
        rojosNum.indexOf(totalNumeros[i]) != -1 &&
        rojosNum.indexOf(totalNumeros[i - 1]) != -1
      ) {
        repeticiones++;
      } else {
        if (repeticiones > datos.totales2.color_Rojo) {
          datos.totales2.color_Rojo++;
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        if (repeticiones > 0) {
          if (datos.totales2.totales.color_Rojo.hasOwnProperty(repeticiones))
            datos.totales2.totales.color_Rojo[repeticiones]++;
          else
            datos.totales2.totales.color_Rojo[repeticiones] = 1;

          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        repeticiones = 0;
      }
    }
  } catch (error) {
    new Notification(`${fecha.toLocaleTimeString} - ${nameRoullete}`, {
      silent: true,
      body: error.message,
    });
  }
}

function getNegros() {
  try {
    let repeticiones = 0;
    let datos = JSON.parse(localStorage.getItem(nameRoullete));

    datos.totales2.totales.color_Negro = {};

    for (let i = 1; i < totalNumeros.length; i++) {
      if (
        negrosNum.indexOf(totalNumeros[i]) != -1 &&
        negrosNum.indexOf(totalNumeros[i - 1]) != -1
      ) {
        repeticiones++;
      } else {
        if (repeticiones > datos.totales2.color_Negro) {
          datos.totales2.color_Negro++;
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        if (repeticiones > 0) {
          if (datos.totales2.totales.color_Negro.hasOwnProperty(repeticiones))
            datos.totales2.totales.color_Negro[repeticiones]++;
          else
            datos.totales2.totales.color_Negro[repeticiones] = 1;

          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        repeticiones = 0;
      }
    }
  } catch (error) {
    new Notification(`${fecha.toLocaleTimeString} - ${nameRoullete}`, {
      silent: true,
      body: error.message,
    });
  }
}

function getImpares() {
  try {
    let repeticiones = 0;
    let datos = JSON.parse(localStorage.getItem(nameRoullete));

    datos.totales2.totales.par_No = {};

    for (let i = 1; i < totalNumeros.length; i++) {
      if (
        (totalNumeros[i] % 2 == 1 || totalNumeros[i] == 0) &&
        (totalNumeros[i - 1] % 2 == 1 || totalNumeros[i - 1] == 0)
      ) {
        repeticiones++;
      } else {
        if (repeticiones > datos.totales2.par_No) {
          datos.totales2.par_No++;
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        if (repeticiones > 0) {
          if (datos.totales2.totales.par_No.hasOwnProperty(repeticiones))
            datos.totales2.totales.par_No[repeticiones]++;
          else
            datos.totales2.totales.par_No[repeticiones] = 1;

          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        repeticiones = 0;
      }
    }
  } catch (error) {
    new Notification(`${fecha.toLocaleTimeString} - ${nameRoullete}`, {
      silent: true,
      body: error.message,
    });
  }
}

function getPares() {
  try {
    let repeticiones = 0;
    let datos = JSON.parse(localStorage.getItem(nameRoullete));

    datos.totales2.totales.par_Si = {};

    for (let i = 1; i < totalNumeros.length; i++) {
      if (
        (totalNumeros[i] % 2 != 1 || totalNumeros[i] == 0) &&
        (totalNumeros[i - 1] % 2 != 1 || totalNumeros[i - 1] == 0)
      ) {
        repeticiones++;
      } else {
        if (repeticiones > datos.totales2.par_Si) {
          datos.totales2.par_Si++;
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        if (repeticiones > 0) {
          if (datos.totales2.totales.par_Si.hasOwnProperty(repeticiones))
            datos.totales2.totales.par_Si[repeticiones]++;
          else
            datos.totales2.totales.par_Si[repeticiones] = 1;

          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        repeticiones = 0;
      }
    }
  } catch (error) {
    new Notification(`${fecha.toLocaleTimeString} - ${nameRoullete}`, {
      silent: true,
      body: error.message,
    });
  }
}

function getPrimerasMitades() {
  try {
    let repeticiones = 0;
    let datos = JSON.parse(localStorage.getItem(nameRoullete));

    datos.totales2.totales.mitad_1 = {};

    for (let i = 1; i < totalNumeros.length; i++) {
      if (totalNumeros[i] <= 18 && totalNumeros[i - 1] <= 18) {
        repeticiones++;
      } else {
        if (repeticiones > datos.totales2.mitad_1) {
          datos.totales2.mitad_1++;
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        if (repeticiones > 0) {
          if (datos.totales2.totales.mitad_1.hasOwnProperty(repeticiones))
            datos.totales2.totales.mitad_1[repeticiones]++;
          else
            datos.totales2.totales.mitad_1[repeticiones] = 1;

          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        repeticiones = 0;
      }
    }
  } catch (error) {
    new Notification(`${fecha.toLocaleTimeString} - ${nameRoullete}`, {
      silent: true,
      body: error.message,
    });
  }
}

function getSegundasMitades() {
  try {
    let repeticiones = 0;
    let datos = JSON.parse(localStorage.getItem(nameRoullete));

    datos.totales2.totales.mitad_2 = {};

    for (let i = 1; i < totalNumeros.length; i++) {
      if (
        (totalNumeros[i] > 18 || totalNumeros[i] == 0) &&
        (totalNumeros[i - 1] > 18 || totalNumeros[i - 1] == 0)
      ) {
        repeticiones++;
      } else {
        if (repeticiones > datos.totales2.mitad_2) {
          datos.totales2.mitad_2++;
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        if (repeticiones > 0) {
          if (datos.totales2.totales.mitad_2.hasOwnProperty(repeticiones))
            datos.totales2.totales.mitad_2[repeticiones]++;
          else
            datos.totales2.totales.mitad_2[repeticiones] = 1;

          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        repeticiones = 0;
      }
    }
  } catch (error) {
    new Notification(`${fecha.toLocaleTimeString} - ${nameRoullete}`, {
      silent: true,
      body: error.message,
    });
  }
}

function getFila1() {
  try {
    let repeticiones = 0;
    let datos = JSON.parse(localStorage.getItem(nameRoullete));

    datos.totales2.totales._fila_1 = {};

    for (let i = 0; i < totalNumeros.length; i++) {
      if (fila1.indexOf(totalNumeros[i]) == -1) {
        repeticiones++;
      } else {
        if (repeticiones > datos.totales2._fila_1) {
          datos.totales2._fila_1++;
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        if (repeticiones > 0) {
          if (datos.totales2.totales._fila_1.hasOwnProperty(repeticiones))
            datos.totales2.totales._fila_1[repeticiones]++;
          else
            datos.totales2.totales._fila_1[repeticiones] = 1;

          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        repeticiones = 0;
      }
    }
  } catch (error) {
    new Notification(`${fecha.toLocaleTimeString} - ${nameRoullete}`, {
      silent: true,
      body: error.message,
    });
  }
}

function getFila2() {
  try {
    let repeticiones = 0;
    let datos = JSON.parse(localStorage.getItem(nameRoullete));

    datos.totales2.totales._fila_2 = {};

    for (let i = 0; i < totalNumeros.length; i++) {
      if (fila2.indexOf(totalNumeros[i]) == -1) {
        repeticiones++;
      } else {
        if (repeticiones > datos.totales2._fila_2) {
          datos.totales2._fila_2++;
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        if (repeticiones > 0) {
          if (datos.totales2.totales._fila_2.hasOwnProperty(repeticiones))
            datos.totales2.totales._fila_2[repeticiones]++;
          else
            datos.totales2.totales._fila_2[repeticiones] = 1;

          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        repeticiones = 0;
      }
    }
  } catch (error) {
    new Notification(`${fecha.toLocaleTimeString} - ${nameRoullete}`, {
      silent: true,
      body: error.message,
    });
  }
}

function getFila3() {
  try {
    let repeticiones = 0;
    let datos = JSON.parse(localStorage.getItem(nameRoullete));

    datos.totales2.totales._fila_3 = {};

    for (let i = 0; i < totalNumeros.length; i++) {
      if (fila3.indexOf(totalNumeros[i]) == -1) {
        repeticiones++;
      } else {
        if (repeticiones > datos.totales2._fila_3) {
          datos.totales2._fila_3++;
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        if (repeticiones > 0) {
          if (datos.totales2.totales._fila_3.hasOwnProperty(repeticiones))
            datos.totales2.totales._fila_3[repeticiones]++;
          else
            datos.totales2.totales._fila_3[repeticiones] = 1;

          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        repeticiones = 0;
      }
    }
  } catch (error) {
    new Notification(`${fecha.toLocaleTimeString} - ${nameRoullete}`, {
      silent: true,
      body: error.message,
    });
  }
}

function getColumna1() {
  try {
    let repeticiones = 0;
    let datos = JSON.parse(localStorage.getItem(nameRoullete));

    datos.totales2.totales._columna_1 = {};

    for (let i = 0; i < totalNumeros.length; i++) {
      if (totalNumeros[i] >= 13 && totalNumeros[i] <= 36) {
        repeticiones++;
      } else {
        if (repeticiones > datos.totales2._columna_1) {
          datos.totales2._columna_1++;
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        if (repeticiones > 0) {
          if (datos.totales2.totales._columna_1.hasOwnProperty(repeticiones))
            datos.totales2.totales._columna_1[repeticiones]++;
          else
            datos.totales2.totales._columna_1[repeticiones] = 1;

          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        repeticiones = 0;
      }
    }
  } catch (error) {
    new Notification(`${fecha.toLocaleTimeString} - ${nameRoullete}`, {
      silent: true,
      body: error.message,
    });
  }
}

function getColumna2() {
  try {
    let repeticiones = 0;
    let datos = JSON.parse(localStorage.getItem(nameRoullete));

    datos.totales2.totales._columna_2 = {};

    for (let i = 0; i < totalNumeros.length; i++) {
      if (
        (totalNumeros[i] >= 1 && totalNumeros[i] <= 12) ||
        (totalNumeros[i] >= 25 && totalNumeros[i] <= 36)
      ) {
        repeticiones++;
      } else {
        if (repeticiones > datos.totales2._columna_2) {
          datos.totales2._columna_2++;
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        if (repeticiones > 0) {
          if (datos.totales2.totales._columna_2.hasOwnProperty(repeticiones))
            datos.totales2.totales._columna_2[repeticiones]++;
          else
            datos.totales2.totales._columna_2[repeticiones] = 1;

          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        repeticiones = 0;
      }
    }
  } catch (error) {
    new Notification(`${fecha.toLocaleTimeString} - ${nameRoullete}`, {
      silent: true,
      body: error.message,
    });
  }
}

function getColumna3() {
  try {
    let repeticiones = 0;
    let datos = JSON.parse(localStorage.getItem(nameRoullete));

    datos.totales2.totales._columna_3 = {};

    for (let i = 0; i < totalNumeros.length; i++) {
      if (totalNumeros[i] >= 1 && totalNumeros[i] <= 24) {
        repeticiones++;
      } else {
        if (repeticiones > datos.totales2._columna_3) {
          datos.totales2._columna_3++;
          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        if (repeticiones > 0) {
          if (datos.totales2.totales._columna_3.hasOwnProperty(repeticiones))
            datos.totales2.totales._columna_3[repeticiones]++;
          else
            datos.totales2.totales._columna_3[repeticiones] = 1;

          localStorage.setItem(nameRoullete, JSON.stringify(datos));
        }

        repeticiones = 0;
      }
    }
  } catch (error) {
    new Notification(`${fecha.toLocaleTimeString} - ${nameRoullete}`, {
      silent: true,
      body: error.message,
    });
  }
}