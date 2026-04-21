import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";
import { assets } from "../assets/admin_assets/assets";

const Reports = ({ token }) => {
  const [orders, setOrders] = useState([]);

  const fetchAllOrders = async () => {
    if (!token) {
      return null;
    }

    try {
      const response = await axios.post(
        backendUrl + "/api/order/list",
        {},
        { headers: { token } }
      );

      if (response.data.success) {
        setOrders(response.data.orders);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, [token]);

  return (
    <div>
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between mb-6">
        <div>
          <h3 className="text-2xl font-semibold">Order Reports</h3>
          <p className="text-sm text-gray-500">View detailed reports for each order.</p>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-300 bg-white p-10 text-center text-gray-500">
          <p className="text-lg font-medium">No reports available yet.</p>
          <p className="mt-2">Once orders are placed, this page will show the report cards.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {orders.map((order) => (
            <div
              key={order._id}
              className="border rounded-lg p-4 shadow-sm bg-white"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div>
                  <p className="font-medium">Order #{order._id}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(order.date).toLocaleString()}
                  </p>
                </div>
                <div className="text-sm text-gray-700">
                  <p>Items: {order.items.length}</p>
                  <p>
                    Total: {currency}
                    {order.amount}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <img className="w-5" src={assets.parcel_icon} alt="order-icon" />
                  <span className="text-sm">{order.status}</span>
                </div>
                <Link
                  to={`/orders/${order._id}`}
                  className="rounded-sm border px-4 py-2 text-sm font-medium"
                >
                  View Report
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Reports;
