// const teclado = 750;
// const mouse = 365;
// const audifonos = 530;

// const total = teclado + mouse + audifonos;
// console.log(total);

// const producto1 = 550;
// const producto2 = 4120
// const producto3 = 2892
// const producto4 = 1200

// const subtotal = producto1 + producto2 + producto3 + producto4;
// const descuento = subtotal * 0.15;
// const total = subtotal - descuento;

// console.log('Subtotal: ', subtotal);
// console.log('Descuento: ', descuento);
// console.log('Total: ', total);

// // ENTRADA
// const precioUnidad = 200 + 44;
// const cantidadComprada = 3;

// // PROCESAMIENTO
// const totalCompra = precioUnidad * cantidadComprada;

// // SALIDA
// console.log("Total a pagar:", totalCompra);

// // ENTRADA
// const anioNacimiento = 2000;
// const anioActual = 2026;

// // PROCESAMIENTO
// const edad = anioActual - anioNacimiento;

// // SALIDA
// console.log("Edad calculada:", edad); // Edad calculada: 26

// // Dolares a pesos
// // ENTRADA
// const dolares1 = 20
// const dolares2 = 55
// const dolares3 = 78
// const dolares4 = 135
// const precioDolar = 20

// // PROCESAMIENTO
// const sumaDolares = dolares1 + dolares2 + dolares3 + dolares4
// const dolarPesos = sumaDolares * precioDolar

// // SALIDA
// console.log("Conversión de Dolares a Pesos:", dolarPesos)


// // Calcular area de un rectángulo
// // ENTRADA
// const base = 55
// const altura = 66

// // PROCESAMIENTO
// const areaRectangulo = base * altura

// // SALIDA
// console.log("El área del rectángulo es de:", areaRectangulo,"cm2");

// // Promedio de examenes
// // ENTRADA
// const nota1 = 8.5
// const nota2 = 6.8
// const nota3 = 9.7

// // PROCESAMIENTO
// const sumaNotas = nota1 + nota2 + nota3
// const promedio = sumaNotas / 3

// // SALIDA
// console.log("El promedio de los tres exámenes es:", promedio);

// const precio = 100;
// const cantidad = 3;

// const total = precio * cantidad;

// console.log(total);


// console.log(total); // ❌ ReferenceError: Cannot access 'total' before initialization

// const precio = 100;
// const cantidad = 3;
// const total = precio * cantidad;


// const precioBase = 250;
// const unidades = 4;
// const porcentajeImpuesto = 0.16; // 16% de IVA

// const subtotal = precioBase * unidades;
// const impuesto = subtotal * porcentajeImpuesto;
// const totalConImpuesto = subtotal + impuesto;

// console.log("Subtotal:", subtotal);
// console.log("Impuesto (16%):", impuesto);
// console.log("Total a pagar:", totalConImpuesto);


// const totalCompra = 800;
// const costoEnvioEstandar = 150;

// let envio;

// if (totalCompra >= 1000) {
//   envio = 0; // Envío gratis
// } else {
//   envio = costoEnvioEstandar;
// }

// const totalFinal = totalCompra + envio;

// console.log("Costo de envío:", envio);
// console.log("Total final:", totalFinal);


// // Calculadora de propina
// const consumo = 650;
// const propina = 0.12;

// const calPropina = consumo * propina
// const consumoTotal =  consumo + calPropina

// console.log("Consumo:", consumo, "MXN");
// console.log("Propina:", calPropina, "MXN");
// console.log("Total a pagar:", consumoTotal, "MXN");

// // Conversor de temperatura
// const celsius = 30;
// const fahrenheit = (celsius * 1.8) + 32

// console.log("La temperatura es de:", fahrenheit,"grados Fahrenheit")

// // Calculo de salario neto
// const salarioBruto = 12000;

// const impuesto = salarioBruto * 0.10
// const seguroMedico = salarioBruto * 0.03
// const deducciones = impuesto + seguroMedico
// const salarioNeto = salarioBruto - deducciones

// console.log("Salario Bruto:", salarioBruto);
// console.log("Impuestos:", impuesto)
// console.log("Seguro Médico:", seguroMedico);
// console.log("Total de deducciones:", deducciones);
// console.log("Salario Neto:", salarioNeto);

// Factura Simple
const precioProducto1 = 120
const precioProducto2 = 340
const precioProducto3 = 240

let descuento;
const porcDescuento = 0.10

const subTotal = precioProducto1 + precioProducto2 + precioProducto3

if(subTotal >= 500) {
    descuento = subTotal * porcDescuento
} else {
    descuento = 0
}

const precioTotal = subTotal - descuento

console.log("Subtotal:", subTotal)
console.log("Descuento aplicado:", descuento)
console.log("Total a pagar:", precioTotal)


