import ThemeButton from "@/components/mine/themeButton/ThemeButton";
import useUIStore from "@/zustand/uiManagementStore";
import { MdMenu } from "react-icons/md";

const NavbarRight = () => {
    const toggleSidebar = useUIStore((state)=>state.toggleSidebar)
    return (
        <div className="navbar-right">
            <MdMenu className="bx  bx-menu " onClick={() => toggleSidebar()}/>
            <ThemeButton />
        </div>
    );
};

export default NavbarRight;
