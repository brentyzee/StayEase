import { useNavigate } from "react-router-dom";

function Navbar({ minimal }) {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const scrollTo = (id) => {
    if (window.location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 300);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="fixed top-0 w-full bg-white shadow z-50 px-10 py-4 flex justify-between items-center">

      <h1 className="font-bold text-xl cursor-pointer" onClick={() => scrollTo("home")}>
        Zenvora
      </h1>

      {!minimal && (
        <div className="flex gap-6 text-gray-700">

          <button onClick={() => scrollTo("home")}>Home</button>
          <button onClick={() => scrollTo("rooms")}>Rooms</button>
          <button onClick={() => scrollTo("about")}>About</button>
          <button onClick={() => scrollTo("contact")}>Contact</button>

          <button onClick={() => navigate("/my-bookings")} className="text-blue-600">
            My Bookings
          </button>

        </div>
      )}

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-4">

        {token ? (
          <button
            onClick={handleLogout}
            className="bg-black text-white px-4 py-2 rounded-lg"
          >
            Logout
          </button>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="bg-black text-white px-4 py-2 rounded-lg"
          >
            Login
          </button>
        )}

      </div>

    </div>
  );
}

export default Navbar;