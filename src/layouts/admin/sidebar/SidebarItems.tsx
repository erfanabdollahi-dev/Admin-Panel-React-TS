import { useState } from "react";
import ItemControl from "./sidebarItems/SidebarItemControl";
import {
    shop,
    cart,
    community,
    connections,
    dashboard,
} from "./sidebarItems/SidebarItemInits";
const SidebarItems = () => {
    const [openMenu, SetOpenMenu] = useState(null);

    const toggleMenu = (menu) => {
        SetOpenMenu(openMenu == menu ? null : menu);
    };
    return (
        <>
            {/* dashbaord */}
            <ItemControl control="item" item={dashboard} />

            {/* shop */}
            <ItemControl
                control="submenu"
                openMenu={openMenu}
                toggleMenu={toggleMenu}
                item={shop}
            />

            {/* cart */}
            <ItemControl
                control="submenu"
                openMenu={openMenu}
                toggleMenu={toggleMenu}
                item={cart}
            />

            {/* community */}
            <ItemControl
                control="submenu"
                openMenu={openMenu}
                toggleMenu={toggleMenu}
                item={community}
            />
            {/* connections */}
            <ItemControl
                control="submenu"
                openMenu={openMenu}
                toggleMenu={toggleMenu}
                item={connections}
            />
        </>
    );
};

export default SidebarItems;
