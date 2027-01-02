import Home from "./Home";
import { Routes, Route } from "react-router-dom";
import Reactjs from "./Reactjs";
import Day8task1 from "../React/Day8task1";
import Day9task1 from "../React/Day9task1";
import Day9task2 from "../React/Day9task2";
import Day10task1 from "../React/Day10task1";
import Day10task2 from "../React/Day10task2";
import Day11task1 from "../React/Day11task1";
import Day11task2 from "../React/Day11task2";
import Day11task3 from "../React/Day11task3";
import Dashboard from "../React/Dashboard";
import Day11task4 from "../React/Day11task4";
import Dashboarde from "../React/Dashboarde";
import Day11task5 from "../React/day11task5";
import Day11login from "../React/Day11login";
import Day11dash from "../React/Day11dash";
import Day12task1 from "../React/Day12task1";
import Day12task2 from "../React/Day12task2";
import Day12task3 from "../React/Day12task3";
import Day12task4 from "../React/Day12task4";
import Day12task5 from "../React/Day12task5";
import Day14task1 from "../React/Day14task1";
import Day14task2 from "../React/Day14task2";
import Day14task3 from "../React/Day14task3";
import Registertask1 from "../React/Day15/Registertask1";
import Logintask1 from "../React/Day15/Logintask1";
import Dashboardtask1 from "../React/Day15/Dashboardtask1";
import CRUD from "../React/Day15/CRUD";
import ProductApi from "../React/Day15/ProductApi";
import Producttask4 from "../React/Day15/Producttask4";
import Paginationtask5 from "../React/Day15/Paginationtask5";
import Task from "../React/Day15/Task";
import Apmain from "../React/Day15/Day15task7/Apmain";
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
    <Route path="/Day11task1" element={<Day11task1/>} />
    <Route path="/Day11task2" element={<Day11task2/>} />
    <Route path="/Day11task3" element={<Day11task3/>} />
    <Route path="/Day11task4" element={<Day11task4/>} />
    <Route path="/Dashboard" element={<Dashboard/>} />
    <Route path="/Dashboarde" element={<Dashboarde/>} />
    <Route path="/Day11task5" element={<Day11task5/>} />
    <Route path="/Day11login" element={<Day11login/>} />
    <Route path="/Day11dash" element={<Day11dash/>} />
    <Route path="/Day12task1" element={<Day12task1/>} />
    <Route path="/Day12task2" element={<Day12task2/>} />
    <Route path="/Day12task3" element={<Day12task3/>} />
    <Route path="/Day12task4" element={<Day12task4/>} />
    <Route path="/Day12task5" element={<Day12task5/>} />
    <Route path="/Day14task1" element={<Day14task1/>} />
    <Route path="/Day14task2" element={<Day14task2/>} />
    <Route path="/Day14task3" element={<Day14task3/>} />
    <Route path="/Registertask1" element={<Registertask1/>} />
    <Route path="/Logintask1" element={<Logintask1/>} />
    <Route path="/Dashboardtask1" element={<Dashboardtask1/>} />
    <Route path="/CRUD" element={<CRUD/>} />
    <Route path="/ProductApi" element={<ProductApi/>} />
    <Route path="/Producttask4" element={<Producttask4/>} />
    <Route path="/Paginationtask5" element={<Paginationtask5/>} />
    <Route path="/Task" element={<Task/>} />
    <Route path="/Day15task7" element={<Apmain/>} />
  </Routes>



    </>
  );
};

export default Routess;
