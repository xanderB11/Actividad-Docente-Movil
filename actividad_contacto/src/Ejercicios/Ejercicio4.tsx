// rafc + enter

// definir interface para estructurar el objeto Alumno
interface Alumno {
    nombre: string;
    edad: number;
    calificacion: number;
}

export const Ejercicio4 = () => {

    const alumnos: Alumno[] = [
        {
            nombre: "Viviana",
            edad: 19,
            calificacion: 10,
        },
        {
            nombre: "Wendy",
            edad: 20,
            calificacion: 8,
        },
        {
            nombre: "Gerson",
            edad: 18,
            calificacion: 9,
        }
    ];

    // función para calcular el promedio de calificaciones
    const promedio = (alumnos: Alumno[]): number => {
        let suma = 0;
        alumnos.forEach((alumno) => {
            suma += alumno.calificacion;
        });
        return suma / alumnos.length;
    };

    return (
        <div>
            <hr />
            <h3>Ejercicio 4 - Alumnos</h3>
            {JSON.stringify(alumnos)}
            <br />
            <small>
                Promedio de calificaciones: {promedio(alumnos)}
            </small>
        </div>
    );
};
