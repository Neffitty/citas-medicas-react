function Navbar({ setView }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <a className="navbar-brand" href="#">Gestión de Citas</a>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <a className="nav-link" href="#" onClick={() => setView("lista")}>Lista de Citas</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#" onClick={() => setView("agendar")}>Agendar Cita</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar;

