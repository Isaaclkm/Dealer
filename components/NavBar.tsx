export default function NavBar() {
  return (
    <nav id="mainNav">
        <div className="nav-logo">Carros<span>RD</span>.com</div>
        <div className="nav-center">
            <a href="#">Comprar</a>
            <a href="#">Vender</a>
            <a href="#">Dealers</a>
            <a href="#">Financiamiento</a>
            <a href="#">Seguros</a>
        </div>
        <div className="nav-right">
            <button className="btn-outline">Mi Cuenta</button>
            <button className="btn-primary">Vende Tu Carro</button>
        </div>
    </nav>
  )
}