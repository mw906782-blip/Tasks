import Home from "./Home";
import { Routes, Route } from "react-router-dom";
import Reactjs from "./Reactjs";
import Day8task1 from "../React/Day8task1";
import Day9task1 from "../React/Day9task1";
import Day9task2 from "../React/Day9task2";
import Day10task1 from "../React/Day10task1";
import Day10task2 from "../React/Day10task2";
const Routess = () => {
  return (
    <>
    


  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/Reactjs" element={<Reactjs />} />
    <Route path="/Day8task1" element={<Day8task1 />} />
    <Route path="/Day9task1" element={<Day9task1/>} />
    <Route path="/Day9task2" element={<Day9task2 />} />
    <Route path="/Day10task1" element={<Day10task1/>} />
    <Route path="/Day10task2" element={<Day10task2/>} />
  </Routes>



    </>
  );
};

export default Routess;
