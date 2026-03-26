function identificarOrden() {
    // 1. Pedir los 3 números despues qe se abre el cuadro de dialogo
    var input1 = prompt("Ingresa el primer número:");
    var input2 = prompt("Ingresa el segundo número:");
    var input3 = prompt("Ingresa el tercer número:");

    // 2. Convertir de texto a number
    var n1 = Number(input1);
    var n2 = Number(input2);
    var n3 = Number(input3);

    var salida = document.getElementById("salida");

    // 3. Verificar si son iguales
    if (n1 === n2 && n2 === n3) {
      var msgIguales = "Los tres números son iguales: " + n1;
      console.log(msgIguales);
      salida.textContent = msgIguales;
      return;
    }

    // 4. Función ordenar un array de 3 números
function ordenarTres(numeros) {
    // copia superficial para no modificar el array original de numeros
    var a = numeros.slice();

    // 5. ordenar de menor a mayor 
        if (a[0] > a[1]) {
          var temp = a[0];
          a[0] = a[1];
          a[1] = temp;
        }

        if (a[1] > a[2]) {
          var temp2 = a[1];
          a[1] = a[2];
          a[2] = temp2;
        }

        // segunda pasada por si el intercambio anterior desordenó el inicio
        if (a[0] > a[1]) {
          var temp3 = a[0];
          a[0] = a[1];
          a[1] = temp3;
        }

        return a; // ya está ordenado ascendente
      }

      // 6. Uordenar, copiar arreglo ordenado e invertirlo
      var numeros = [n1, n2, n3];
      var asc = ordenarTres(numeros);         // ordenar menor amayor
      var desc = asc.slice().reverse();       // invertir el orden

      var menor = asc[0];
      var centro = asc[1];
      var mayor = asc[2];
// prsentar en la consola
      var texto =
        "Números ingresados:" + n1 + "," + n2 + "," + n3 + "\n\n" +
        "Orden de mayor a menor:" + desc.join(",") + "\n" +
        "Orden de menor a mayor:" + asc.join(",") + "\n\n" +
        "Mayor:" + mayor + "\n" +
        "Centro:" + centro + "\n" +
        "Menor:" + menor;

      console.log(texto);
      salida.textContent = texto;
    }
