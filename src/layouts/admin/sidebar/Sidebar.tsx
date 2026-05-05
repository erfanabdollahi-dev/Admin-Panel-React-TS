import { useEffect, useRef } from "react";
import SidebarItems from "./SidebarItems";
import SidebarInfo from "./SidebarInfo";
import "@/assets/css/sidebarStyle.css";
import useUIStore from "@/zustand/uiManagementStore";

const Sidebar = () => {
    // 👇 Get state and actions from your store
    const sidebarOpen = useUIStore((state) => state.sidebarOpen);
    const setSidebar = useUIStore((state) => state.setSidebar);

    const sidebarRef = useRef<HTMLDivElement>(null);

    const handleClickOutside = (event: MouseEvent) => {
        if (
            sidebarRef.current &&
            !sidebarRef.current.contains(event.target as Node)
        ) {
            setSidebar(false); // 👈 Close sidebar when clicking outside
        }
    };

    useEffect(() => {
        const isLargeScreen = window.innerWidth <= 1024;
        if (sidebarOpen && isLargeScreen) {
            document.addEventListener("mousedown", handleClickOutside);
        } else {
            document.removeEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [sidebarOpen]); // 👈 Re-run when sidebarOpen changes

    return (
        <aside
            ref={sidebarRef}
            className={`sidebar ${!sidebarOpen ? "sidebar-closed" : ""}`} // 👈 Toggle class
            onClick={() => {
                if (!sidebarOpen) {
                    setSidebar(true); // 👈 Open sidebar when clicking closed sidebar
                }
            }}
        >
            <SidebarInfo />
            <SidebarItems />
        </aside>
    );
};

export default Sidebar;
