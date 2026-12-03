import './style.css'
//contrato: como queremos que sea el dato
interface Actividad{
  id:number;
  nombre:string;
  duracion:number;
}

const form = document.querySelector<HTMLFormElement>("#formActividad")!;

const nombreInput = document.querySelector<HTMLInputElement>(
    "#nombre"
)!;

const duracionInput = document.querySelector<HTMLInputElement>(
    "#duracion"
)!;

const lista = document.querySelector<HTMLUListElement>(
    "#lista"
)!;

const btnLimpiar = document.querySelector<HTMLButtonElement>("#btnLimpiar")!;


 //NUESTRO type guard: comprobar que el valor que viene sea valido
function esActividad(valor: unknown): valor is Actividad {
    if (typeof valor !== "object" || valor === null) {
        return false;
    }

    return (
        "id" in valor &&
        typeof valor.id === "number" &&
        "nombre" in valor &&
        typeof valor.nombre === "string" &&
        "duracion" in valor &&
        typeof valor.duracion === "number"
    );
}


const CLAVE = "mis-actividades";

function obtenerActividades(): Actividad[] {
    try {
        const datos = localStorage.getItem(CLAVE);

        if (datos === null) {
            return [];
        }

        const resultado: unknown = JSON.parse(datos);

        if (
            !Array.isArray(resultado) ||
            !resultado.every(esActividad)
        ) {
            return [];
        }

        return resultado;

    } catch (error) {
        console.error("Error al recuperar actividades:", error);
        return [];
    }
}

function guardarActividades(actividades: Actividad[]): void {
    try {
        localStorage.setItem(
            CLAVE,
            JSON.stringify(actividades)
        );
    } catch (error) {
        console.error("Error al guardar:", error);
        alert("No se pudieron guardar las actividades");
    }
}

function mostrarActividades(): void {
    const actividades = obtenerActividades();

    lista.innerHTML = "";

    actividades.forEach((actividad) => {
        const li = document.createElement("li");

        li.textContent =
            `${actividad.nombre} - ${actividad.duracion} minutos`;

            const boton = document.createElement("button");
            boton.textContent = "Eliminar"

            boton.addEventListener("click",()=>{
              eliminarActividad(actividad.id)
            })
        lista.appendChild(boton);
        lista.appendChild(li);
    });
}
function eliminarActividad(id: number): void {
    const actividades = obtenerActividades();

    const resultado = actividades.filter(
        (actividad) => actividad.id !== id
    );

    guardarActividades(resultado);

    mostrarActividades();
}

btnLimpiar.addEventListener("click", () => {
  const confirmar = confirm("¿Estás seguro de que querés borrar todas las actividades?");

  if (confirmar) {
    localStorage.removeItem(CLAVE);
    mostrarActividades();
  }
});

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = nombreInput.value.trim();
    const duracion = Number(duracionInput.value);

    if (nombre === "" || !Number.isFinite(duracion) || duracion <= 0) {
        alert("Ingresá datos válidos");
        return;
    }

    const actividades = obtenerActividades();

    const nuevaActividad: Actividad = {
        id: Date.now(),
        nombre: nombre,
        duracion: duracion
    };

    actividades.push(nuevaActividad);

    guardarActividades(actividades);

    form.reset();

    mostrarActividades();
});

mostrarActividades()