import type { ColumnaTabla } from "../types/academico";

interface DataTableProps<T extends { id: string | number }> {
  data: T[];
  columns: ColumnaTabla<T>[];
  onEditar?: (row: T) => void;
}

export function DataTable<T extends { id: string | number }>({
  data,
  columns,
  onEditar
}: DataTableProps<T>) {
  return (
    <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "1rem" }}>
      <thead>
        <tr>
          {columns.map((column) => (
            <th
              key={String(column.key)}
              style={{
                borderBottom: "1px solid #ccc",
                textAlign: "left",
                padding: "0.75rem"
              }}
            >
              {column.header}
            </th>
          ))}
          {onEditar && (
            <th
              style={{
                borderBottom: "1px solid #ccc",
                textAlign: "left",
                padding: "0.75rem"
              }}
            >
              Acciones
            </th>
          )}
        </tr>
      </thead>

      <tbody>
        {data.map((row) => (
          <tr key={String(row.id)}>
            {columns.map((column) => {
              const value = row[column.key];

              return (
                <td
                  key={String(column.key)}
                  style={{
                    borderBottom: "1px solid #eee",
                    padding: "0.75rem"
                  }}
                >
                  {column.render ? column.render(value, row) : String(value)}
                </td>
              );
            })}

            {onEditar && (
              <td
                style={{
                  borderBottom: "1px solid #eee",
                  padding: "0.75rem"
                }}
              >
                <button onClick={() => onEditar(row)}>Editar</button>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}