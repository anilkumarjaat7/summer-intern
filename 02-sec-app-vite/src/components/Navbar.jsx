import "./Style.css";

function Navbar() {
  return (
    <div className="navbar">
      <div className="logo">MYSHOP</div>
      <ul className="nav-links">
        <li>
          <a href="#">Home</a>
        </li>
        <li>
          <a href="#">Products</a>
        </li>
        <li>
          <a href="#">About</a>
        </li>
        <li>
          <a href="#">Contact</a>
        </li>
      </ul>
    </div>
  );
}
export default Navbar;
