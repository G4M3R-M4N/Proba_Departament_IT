import React from "react";
import './PageLayout.css'

import Navbar from "../Pages/Header&Footer/Navbar";
import { Outlet } from "react-router-dom";
import Footer from "../Pages/Header&Footer/Footer";
export default function PageLayout()
{   
    return (
        <div className="pageWrapper">
            <Navbar/>
            <Outlet/>
        </div>
    )
}