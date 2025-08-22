
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ListaCitas from "./pages/ListaCitas";
import NuevaCita from "./pages/NuevaCita";

const seed = [
  {
    id: 1,
    nombrePaciente: "Juan Pérez",
    fecha: "2025-08-23T10:30:00",
    especialidad: "Cardiología",
    estado: "Pendiente",
  },
  {
    id: 2,
    nombrePaciente: "María López",
    fecha: "2025-08-24T14:00:00",
    especialidad: "Pediatría",
    estado: "Confirmada",
  },
];

function App() {
  const [view, setView] = useState("lista"); 
  const [citas, setCitas] = useState(() => {
    const saved = localStorage.getItem("citas");
    return saved ? JSON.parse(saved) : seed;
  });
  const [citaActual, setCitaActual] = useState(null); 

  // Persistencia
  useEffect(() => {
    localStorage.setItem("citas", JSON.stringify(citas));
  }, [citas]);

  const guardarCita = (cita) => {
    setCitas((prev) => {
      const existe = prev.some((c) => c.id === cita.id);
      return existe ? prev.map((c) => (c.id === cita.id ? cita : c)) : [...prev, cita];
    });
    setCitaActual(null);
    setView("lista");
  };

  const editarCita = (cita) => {
    setCitaActual(cita);
    setView("agendar");
  };

  const cancelarCita = (id) => {
    setCitas((prev) =>
      prev.map((c) => (c.id === id ? { ...c, estado: "Cancelada" } : c))
    );
  };

  const cancelarForm = () => {
    setCitaActual(null);
    setView("lista");
  };

  return (
    <>
      <Navbar setView={setView} />
      <div className="container my-4">
        {view === "lista" && (
          <ListaCitas citas={citas} onEditar={editarCita} onCancelar={cancelarCita} />
        )}
        {view === "agendar" && (
          <NuevaCita
            citaActual={citaActual}
            onGuardar={guardarCita}
            onCancelarForm={cancelarForm}
          />
        )}
      </div>
    </>
  );
}

export default App;

