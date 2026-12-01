import React from "react";
import './PageLayout.css'

import Navbar from "../Pages/Header&Footer/Navbar";
import { Outlet } from "react-router-dom";
export default function PageLayout()
{   
    return (
        <div className="container">
            <Navbar/>
            <Outlet/>
        </div>
    )
}