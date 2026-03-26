Proceso OrdenarTresNumeros
	
    Definir n1, n2, n3 Como Real
    Definir menor, centro, mayor Como Real
	
    // 1. Solicitar los numeros
    Escribir "Ingresa el primer número:"
    Leer n1
	
    Escribir "Ingresa el segundo número:"
    Leer n2
	
    Escribir "Ingresa el tercer número:"
    Leer n3
	
    // 2. Verificar si los tres son iguales
    Si n1 = n2 Y n2 = n3 Entonces
        Escribir "Los tres números son iguales: ", n1
	FinSi

// 3. identificar el menor
menor <- n1
Si n2 < menor Entonces
	menor <- n2
FinSi
Si n3 < menor Entonces
	menor <- n3
FinSi

// 4. identificar el mayor
mayor <- n1
Si n2 > mayor Entonces
	mayor <- n2
FinSi
Si n3 > mayor Entonces
	mayor <- n3
FinSi

// 5. identificar el del centro, el que no es ni menor ni mayor
Si (n1 <> menor) Y (n1 <> mayor) Entonces
	centro <- n1
Sino
	Si (n2 <> menor) Y (n2 <> mayor) Entonces
		centro <- n2
	Sino
		centro <- n3
	FinSi
FinSi

// 6. Mostrar los resultados
Escribir "Números ingresados: ", n1, ", ", n2, ", ", n3

Escribir "Orden de mayor a menor: ", mayor, ", ", centro, ", ", menor
Escribir "Orden de menor a mayor: ", menor, ", ", centro, ", ", mayor

Escribir "Mayor: ", mayor
Escribir "Centro: ", centro
Escribir "Menor: ", menor

FinProceso