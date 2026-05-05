import Dashboard from "@/pages/dashboard/Dashboard";
import { Route, Routes } from "react-router-dom";

const Content = () => {
    return (
        <>
            <Routes>
                {/* <Route path="/" element={<Dashboard />} />
                <Route path="/products" element={<Product />} />
                <Rouste path="/categories" element={<Category />} />
                <Route path="/colors" element={<Color />} />
                <Route path="/garanties" element={<Garanty />} />
                <Route path="/brands" element={<Brand />} /> */}

                <Route element={<Dashboard />} path="*"  />
            </Routes>
        </>
    );
};

export default Content;
