export const Ejercicio2 = () => {

    const mensaje = () => {
        console.log("Segundo Sistemas");
    }

    const Arreglo = (numeros: number[]): number => {
        mensaje();
        return numeros.reduce((acumulador, numero) => acumulador + numero, 0);
    }

  return (
    <div>
      <hr />
        <h3>Ejercicio 2 - Arreglo.</h3>
        <small>
          La suma del arreglo es: {Arreglo([5, 10, 15, 20])}
        </small>
    </div>
  )
}
