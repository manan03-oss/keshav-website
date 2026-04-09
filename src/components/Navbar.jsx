import logo from '../assets/logo.jpeg'; // Change to .jpg if your logo is a JPG

function Navbar() {
  return (
    <nav className="navbar">
      <img src={logo} alt="Keshav Refreshment Logo" className="logo-img" />
      <h2>Keshav Refreshment</h2>
    </nav>
  );
}

export default Navbar;