import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";

const OrderReport = ({ token }) => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchOrder = async () => {
    if (!token || !orderId) {
      return null;
    }

    setLoading(true);
    try {
      const response = await axios.post(
        backendUrl + "/api/order/single",
        { orderId },
        { headers: { token } }
      );

      if (response.data.success) {
        setOrder(response.data.order);
      } else {
        toast.error(response.data.message || "Unable to load order report");
      }
    } catch (error) {
      toast.error(error.message || "Unable to load order report");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [orderId, token]);

  if (loading) {
    return <p className="py-10 text-center">Loading report...</p>;
  }

  if (!order) {
    return (
      <div className="py-10 text-center text-gray-600">
        <p>Order not found.</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 border px-4 py-2 rounded-sm"
        >
          Back to Orders
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">Order Report</h2>
          <p className="text-sm text-gray-500">Order ID: {order._id}</p>
        </div>
        <button
          onClick={() => navigate(-1)}
          className="border px-4 py-2 rounded-sm"
        >
          Back to Orders
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="border rounded-lg p-5 bg-white shadow-sm">
          <h3 className="text-lg font-medium mb-3">Customer</h3>
          <p className="text-sm text-gray-700">
            {order.address.firstName} {order.address.lastName}
          </p>
          <p className="text-sm text-gray-700">{order.address.phone}</p>
          <p className="mt-3 text-sm text-gray-700">{order.address.street}</p>
          <p className="text-sm text-gray-700">
            {order.address.city}, {order.address.state}
          </p>
          <p className="text-sm text-gray-700">
            {order.address.country} - {order.address.zipcode}
          </p>
        </div>

        <div className="border rounded-lg p-5 bg-white shadow-sm">
          <h3 className="text-lg font-medium mb-3">Order Summary</h3>
          <p className="text-sm text-gray-700">Status: {order.status}</p>
          <p className="text-sm text-gray-700">
            Payment: {order.payment ? "Completed" : "Pending"}
          </p>
          <p className="text-sm text-gray-700">
            Method: {order.paymentMethod}
          </p>
          <p className="text-sm text-gray-700">
            Date: {new Date(order.date).toLocaleString()}
          </p>
          <p className="mt-3 text-sm text-gray-700">
            Total: {currency}{order.amount}
          </p>
        </div>
      </div>

      <div className="border rounded-lg p-5 bg-white shadow-sm">
        <h3 className="text-lg font-medium mb-4">Ordered Items</h3>
        <div className="space-y-3">
          {order.items.map((item, index) => (
            <div
              key={index}
              className="grid grid-cols-12 gap-3 items-center border-b pb-3"
            >
              <div className="col-span-7">
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-gray-500">Size: {item.size}</p>
              </div>
              <div className="col-span-5 flex flex-col sm:flex-row sm:items-center sm:justify-end gap-2 text-sm text-gray-700">
                <span>Qty: {item.quantity}</span>
                <span>
                  {currency}{item.price}
                </span>
                <span>
                  Subtotal: {currency}{item.price * item.quantity}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OrderReport;
