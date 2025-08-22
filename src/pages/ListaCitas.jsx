
function ListaCitas({ citas, onCancelar, onEditar }) {
  return (
    <div>
      <h3>Lista de Citas</h3>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Paciente</th>
            <th>Fecha</th>
            <th>Hora</th>
            <th>Especialidad</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {citas.length === 0 ? (
            <tr><td colSpan="6">No hay citas registradas</td></tr>
          ) : (
            citas.map((cita) => (
              <tr key={cita.id}>
                <td>{cita.nombrePaciente}</td>
                <td>{new Date(cita.fecha).toLocaleDateString()}</td>
                <td>{new Date(cita.fecha).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</td>
                <td>{cita.especialidad}</td>
                <td>{cita.estado}</td>
                <td>
                  <button className="btn btn-warning btn-sm me-2" onClick={() => onEditar(cita)}>Editar</button>
                  <button className="btn btn-danger btn-sm" onClick={() => onCancelar(cita.id)}>Cancelar</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default ListaCitas;
