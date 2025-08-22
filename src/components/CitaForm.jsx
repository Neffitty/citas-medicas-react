
import { useEffect, useState } from "react";

const toInputValue = (iso) => (iso ? iso.slice(0, 16) : ""); 

function CitaForm({ citaActual, onGuardar, onCancelarForm }) {
  const [nombrePaciente, setNombrePaciente] = useState("");
  const [fecha, setFecha] = useState("");
  const [especialidad, setEspecialidad] = useState("Cardiología");
  const [estado, setEstado] = useState("Pendiente");

  useEffect(() => {
    if (citaActual) {
      setNombrePaciente(citaActual.nombrePaciente);
      setFecha(toInputValue(citaActual.fecha));
      setEspecialidad(citaActual.especialidad);
      setEstado(citaActual.estado);
    } else {
      setNombrePaciente("");
      setFecha("");
      setEspecialidad("Cardiología");
      setEstado("Pendiente");
    }
  }, [citaActual]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nombrePaciente.trim() || !fecha) {
      alert("Por favor completa nombre y fecha/hora.");
      return;
    }
    const nueva = {
      id: citaActual ? citaActual.id : Date.now(),
      nombrePaciente,
      fecha: new Date(fecha).toISOString(),
      especialidad,
      estado,
    };
    onGuardar(nueva);
  };

  return (
    <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
      <h4 className="mb-3">{citaActual ? "Editar Cita" : "Agendar Nueva Cita"}</h4>

      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label">Nombre del Paciente</label>
          <input
            type="text"
            className="form-control"
            value={nombrePaciente}
            onChange={(e) => setNombrePaciente(e.target.value)}
            required
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Fecha y Hora</label>
          <input
            type="datetime-local"
            className="form-control"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
            required
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Especialidad</label>
          <select
            className="form-select"
            value={especialidad}
            onChange={(e) => setEspecialidad(e.target.value)}
          >
            <option>Cardiología</option>
            <option>Pediatría</option>
            <option>Neurología</option>
            <option>Medicina General</option>
            <option>Dermatología</option>
          </select>
        </div>

        <div className="col-md-6">
          <label className="form-label">Estado</label>
          <select
            className="form-select"
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
          >
            <option>Pendiente</option>
            <option>Confirmada</option>
            <option>Cancelada</option>
          </select>
        </div>
      </div>

      <div className="mt-3">
        <button type="submit" className="btn btn-success me-2">Guardar</button>
        <button type="button" className="btn btn-secondary" onClick={onCancelarForm}>
          Cancelar
        </button>
      </div>
    </form>
  );
}

export default CitaForm;
