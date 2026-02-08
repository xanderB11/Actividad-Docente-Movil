export const Ejercicio3 = () => {

    const mensaje = () => {
        console.log("Segundo Sistemas");
    }

    const dividirArreglo = (numeros: number[]): number[] => {
        mensaje();
        return numeros.map(numero => numero / 5);
    }

  return (
    <div>
        <hr />
        <h3>Ejercicio 3 - Arreglo con map.</h3>
        <small>
          Nuevo arreglo: {dividirArreglo([5,10,15,20,25,30,35,40,45,50]).join(", ")}
        </small>
    </div>
  )
}
