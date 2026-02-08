import { useState } from "react"

export const Ejercicio5 = () => {
    const [contador, setcontador] = useState<number>(0);
    const cambiarContador = (numero: number): void  => {
    setcontador(contador + numero);
}


return (
    <div>
        <hr />
        <h3>Ejercicio 5 - Hook UseState.</h3>
        <br />
        <small className="btn btn-primary "> {contador}</small>
        <br /> <br />
        <button className="btn btn-success"
            onClick={() => cambiarContador(5)}>
            +5</button>
        &nbsp;
        <button className="btn btn-danger "
            onClick={() => cambiarContador(-5)}
            disabled={contador == 0}>
            -5</button>

    </div>
)
}
