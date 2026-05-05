import NavbarLeft from "./NavbarLeft";
import NavbarMid from "./NavbarMid";
import NavbarRight from "./NavbarRight";
import "@/assets/css/navbarStyle.css";
const Navbar = () => {
    return (
        <nav className="navbar">
            <NavbarRight />
            <NavbarMid />
            <NavbarLeft />
        </nav>
    );
};

export default Navbar;
