import CitaForm from "../components/CitaForm";

function NuevaCita({ citaActual, onGuardar, onCancelarForm }) {
  return (
    <div>
      <CitaForm
        citaActual={citaActual}
        onGuardar={onGuardar}
        onCancelarForm={onCancelarForm}
      />
    </div>
  );
}

export default NuevaCita;
