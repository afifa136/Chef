import React from "react";
import { Link } from "react-router-dom";
import slogo from "../assets/slogo.png";


const DashSidebar = () => {
  return (
    <aside className="w-64 bg-slate-950 text-white p-4">
      <div className="text-xl font-bold mb-8 flex items-center">
        <img src={slogo}className="w-8 h-8 mr-2" />
        Chef Kitchen
      </div>
      <nav className="flex flex-col gap-2">
        <Link
          to="/dashboard/category"
          className="px-4 py-2 rounded hover:bg-orange-500 hover:text-white transition-colors"
        >
          Category
        </Link>
        <Link
          to="/dashboard/products"
          className="px-4 py-2 rounded hover:bg-orange-500 hover:text-white transition-colors"
        >
          Products
        </Link>
        <Link
          to="/dashboard/orders"
          className="px-4 py-2 rounded hover:bg-orange-500 hover:text-white transition-colors"
        >
          Orders
        </Link>
      </nav>
    </aside>
  );
};

export default DashSidebar;
