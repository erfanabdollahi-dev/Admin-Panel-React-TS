import SidebarItem from "./SidebarItem";

const ItemControl = (props) => {
    switch (props.control) {
        case "item":
            return <SidebarItem {...props} />;
        case "submenu":
            return <SidebarItem {...props} />;
        default:
            return null;
    }
};

export default ItemControl;
