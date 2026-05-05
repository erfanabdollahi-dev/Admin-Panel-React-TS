
import { useLocation, useNavigate } from "react-router-dom";

const SidebarItem = ({item}) => {
    const navigate = useNavigate();
    const location = useLocation();
    const currentPath = location.pathname;

    return (
        <>
            <div className="sidebar-item">
                <ul className="sidebar-item">
                    <li
                        className={`sidebar-item-child  group ${
                            currentPath == item.path
                                ? "sidebar-item-active"
                                : null
                        }`}
                        onClick={() => {
                            navigate(item.path);
                        }}
                    >
                        <i className={`${item.icon} sidebar-item-icon `}></i>
                        <h2 className="sidebar-item-title ">{item.title}</h2>
                    </li>
                </ul>
            </div>

            <div className="dashed"></div>
        </>
    );
};

export default SidebarItem;
