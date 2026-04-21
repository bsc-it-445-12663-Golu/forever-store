import React from "react";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/admin_assets/assets";

const Sidebar = () => {
  return (
    <div className="w-[18%] min-h-screen border-r-2">
      <div className="flex flex-col gap-4 pt-6 pl-[20%] text-[15px]">
        <NavLink
          className={({ isActive }) =>
            `flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l transition ${
              isActive ? "bg-gray-100 text-blue-600 font-semibold" : "hover:bg-gray-50"
            }`
          }
          to={"/add"}
        >
          <img className="w-5 h-5" src={assets.add_icon} alt="add-icon" />
          <p className="hidden md:block">Add Items</p>
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            `flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l transition ${
              isActive ? "bg-gray-100 text-blue-600 font-semibold" : "hover:bg-gray-50"
            }`
          }
          to={"/list"}
        >
          <img className="w-5 h-5" src={assets.order_icon} alt="list-icon" />
          <p className="hidden md:block">List Items</p>
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            `flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l transition ${
              isActive ? "bg-gray-100 text-blue-600 font-semibold" : "hover:bg-gray-50"
            }`
          }
          to={"/orders"}
        >
          <img className="w-5 h-5" src={assets.order_icon} alt="order-icon" />
          <p className="hidden md:block">Orders</p>
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            `flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l transition ${
              isActive ? "bg-gray-100 text-blue-600 font-semibold" : "hover:bg-gray-50"
            }`
          }
          to={"/reports"}
        >
          <img className="w-5 h-5" src={assets.order_icon} alt="report-icon" />
          <p className="hidden md:block">Reports</p>
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            `flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l transition ${
              isActive ? "bg-gray-100 text-blue-600 font-semibold" : "hover:bg-gray-50"
            }`
          }
          to={"/project-report"}
        >
          <img className="w-5 h-5" src={assets.order_icon} alt="report-page-icon" />
          <p className="hidden md:block">Project Report</p>
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
