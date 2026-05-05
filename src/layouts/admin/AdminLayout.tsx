
import Navbar from "./navbar/Navbar";
import Content from "./content/Content";
import Sidebar from "./sidebar/Sidebar";

const AdminLayout = () => {
    return (
        <>
            <Navbar />
            <Sidebar />
            <Content />
        </>
    );
};

export default AdminLayout;
