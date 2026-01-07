import { BrowserRouter, Route, Routes } from "react-router";
import Home from "../Pages/Home";
import Signup from "../Pages/Signup";

export default function AppRouter() {
    return <>
        <BrowserRouter>
            <Routes>
                <Route path="/*" element={<Home />} />
                <Route path="login" element={<Signup />} />
            </Routes>
        </BrowserRouter>
    </>
}