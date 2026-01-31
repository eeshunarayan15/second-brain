import { Route, Routes } from "react-router-dom"
import Home from "../src/Home/Home"
import Signin from "../Auth/Signin";
import SignUp from "../Auth/SignUp";
import SharedContentPage from "../SharedContentPage";



const Routing = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/signin" element={<Signin />} />
      <Route path="/brain/:hash" element={<SharedContentPage />} />
    </Routes>
  );
}

export default Routing