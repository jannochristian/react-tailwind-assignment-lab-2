import image from "./asset/selin.jpg";

function Header() {
  return (
    <header className="bg-red-500 text-white p-4 text-center">
      <h1 className="text-xl font-bold mb-4">PROFILE ASSIGNMENT</h1>

      <div className="flex flex-col items-center mb-4">
      <img
          src={image}
          alt="Profile"
          className="w-20 h-20 rounded-full"
        />
        <p className="font-semibold">Janno Christian Chua</p>
      </div>
      <nav className="nav">
        <ul>
          <li><a href="/home">Home</a></li>
          <li><a href="/products">Products</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
