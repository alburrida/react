import { useState } from "react";
import { DataTable } from "./components/DataTable";
import type { Estudiante, ColumnaTabla } from "./types/academico";
import { calcularDiferenciaDias } from "./utils/date-utils";

const estudiantesIniciales: Estudiante[] = [
  {
    id: "EST-001",
    nombre: "Brais Pérez",
    email: "brais@example.com",
    curso: 3,
    activo: true,
    fechaAlta: new Date("2025-09-10")
  },
  {
    id: "EST-002",
    nombre: "Lucía García",
    email: "lucia@example.com",
    curso: 2,
    activo: false,
    fechaAlta: new Date("2025-10-01")
  },
  {
    id: "EST-003",
    nombre: "Mario López",
    email: "mario@example.com",
    curso: 4,
    activo: true,
    fechaAlta: new Date("2025-09-15")
  }
];

function App() {
  const [estudiantes, setEstudiantes] = useState<Estudiante[]>(estudiantesIniciales);

  const [editandoId, setEditandoId] = useState<string | null>(null);

  const [borradorEdicion, setBorradorEdicion] = useState<Partial<Estudiante>>({});

  const columnas: ColumnaTabla<Estudiante>[] = [
    {
      key: "id",
      header: "ID"
    },
    {
      key: "nombre",
      header: "Nombre"
    },
    {
      key: "email",
      header: "Email"
    },
    {
      key: "curso",
      header: "Curso"
    },
    {
      key: "activo",
      header: "Activo",
      render: (value) => ((value as boolean) ? "Sí" : "No")
    },
    {
      key: "fechaAlta",
      header: "Fecha de alta",
      render: (value) => (value as Date).toLocaleDateString("es-ES")
    }
  ];

  function iniciarEdicion(estudiante: Estudiante): void {
    setEditandoId(estudiante.id);
    setBorradorEdicion({
      nombre: estudiante.nombre,
      email: estudiante.email,
      curso: estudiante.curso,
      activo: estudiante.activo
    });
  }

  function actualizarCampo<K extends keyof Estudiante>(
    campo: K,
    valor: Estudiante[K]
  ): void {
    setBorradorEdicion((previo) => ({
      ...previo,
      [campo]: valor
    }));
  }

  function guardarCambios(): void {
    if (editandoId === null) {
      return;
    }

    setEstudiantes((previos) =>
      previos.map((estudiante) =>
        estudiante.id === editandoId
          ? {
              ...estudiante,
              ...borradorEdicion
            }
          : estudiante
      )
    );

    setEditandoId(null);
    setBorradorEdicion({});
  }

  function cancelarEdicion(): void {
    setEditandoId(null);
    setBorradorEdicion({});
  }

  return (
    <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "2rem" }}>
      <h1>Panel de estudiantes</h1>
      <p>
        Ejemplo de componente genérico <strong>DataTable&lt;T&gt;</strong> con edición
        usando <strong>Partial&lt;T&gt;</strong>.
      </p>

      <DataTable data={estudiantes} columns={columnas} onEditar={iniciarEdicion} />

      {editandoId && (
        <section
          style={{
            marginTop: "2rem",
            padding: "1rem",
            border: "1px solid #ccc",
            borderRadius: "8px"
          }}
        >
          <h2>Editando estudiante: {editandoId}</h2>

          <div style={{ display: "grid", gap: "1rem", maxWidth: "500px" }}>
            <label>
              Nombre
              <input
                type="text"
                value={borradorEdicion.nombre ?? ""}
                onChange={(e) => actualizarCampo("nombre", e.target.value)}
                style={{ display: "block", width: "100%", marginTop: "0.25rem" }}
              />
            </label>

            <label>
              Email
              <input
                type="email"
                value={borradorEdicion.email ?? ""}
                onChange={(e) => actualizarCampo("email", e.target.value)}
                style={{ display: "block", width: "100%", marginTop: "0.25rem" }}
              />
            </label>

            <label>
              Curso
              <input
                type="number"
                value={borradorEdicion.curso ?? 1}
                onChange={(e) => actualizarCampo("curso", Number(e.target.value))}
                style={{ display: "block", width: "100%", marginTop: "0.25rem" }}
              />
            </label>

            <label>
              Activo
              <select
                value={borradorEdicion.activo === true ? "true" : "false"}
                onChange={(e) => actualizarCampo("activo", e.target.value === "true")}
                style={{ display: "block", width: "100%", marginTop: "0.25rem" }}
              >
                <option value="true">Sí</option>
                <option value="false">No</option>
              </select>
            </label>
          </div>

          <div style={{ marginTop: "1rem", display: "flex", gap: "0.75rem" }}>
            <button onClick={guardarCambios}>Guardar cambios</button>
            <button onClick={cancelarEdicion}>Cancelar</button>
          </div>
        </section>
      )}

      <section style={{ marginTop: "2rem" }}>
        <h2>Diferencia de días desde el alta</h2>
        <ul>
          {estudiantes.map((estudiante) => (
            <li key={estudiante.id}>
              {estudiante.nombre}:{" "}
              {calcularDiferenciaDias(estudiante.fechaAlta, new Date())} días
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default App;