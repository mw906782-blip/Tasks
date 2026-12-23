import Home from "./Home";
import { Routes, Route } from "react-router-dom";
import Reactjs from "./Reactjs";
import Day8task1 from "../React/Day8task1";
const Routess = () => {
  return (
    <>
    


  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/Reactjs" element={<Reactjs />} />
    <Route path="/Day8task1" element={<Day8task1 />} />
  </Routes>



    </>
  );
};

export default Routess;
