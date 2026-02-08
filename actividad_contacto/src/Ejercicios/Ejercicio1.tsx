
export const Ejercicio1 = () => {



    const area = (lado1: number, lado2: number): number => {
        mensaje();
        return lado1 * lado2;
    }

    const mensaje = () => {
        console.log("Segundo Sistemas");
    }
    return (
        <div>
            <h3>Ejercicio 1 - Area de un cuadrado.</h3>
            <small>El Área del cuadrado es: {area(5, 8)}</small>
        </div>
    )
}
