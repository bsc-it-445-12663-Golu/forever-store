import React, { useEffect, useMemo, useRef, useState } from "react";
import axios from "axios";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { backendUrl } from "../App";

const ProjectReport = ({ token }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const reportRef = useRef(null);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = async () => {
    if (!reportRef.current) return;

    try {
      const element = reportRef.current;
      const canvas = await html2canvas(element, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({ orientation: "portrait", unit: "px", format: "a4" });
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let position = 0;
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);

      if (imgHeight > pageHeight) {
        while (position + imgHeight > pageHeight) {
          position -= pageHeight;
          pdf.addPage();
          pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        }
      }

      pdf.save("ecommerce-project-report.pdf");
    } catch (err) {
      console.error(err);
      alert("Failed to download PDF. Try again.");
    }
  };

  useEffect(() => {
    const fetchOrders = async () => {
      if (!token) return;
      setLoading(true);
      setError("");

      try {
        const response = await axios.post(
          `${backendUrl}/api/order/list`,
          {},
          { headers: { token } }
        );

        if (response.data.success) {
          setOrders(response.data.orders);
        } else {
          setError(response.data.message || "Failed to load report data.");
        }
      } catch (err) {
        setError(err?.message || "Unable to fetch orders.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [token]);

  const stats = useMemo(() => {
    const statusCounts = orders.reduce((acc, order) => {
      acc[order.status] = (acc[order.status] || 0) + 1;
      return acc;
    }, {});

    const payments = orders.reduce(
      (acc, order) => {
        acc.total += order.amount || 0;
        if (order.payment) acc.completed += 1;
        else acc.pending += 1;
        return acc;
      },
      { total: 0, completed: 0, pending: 0 }
    );

    return {
      totalOrders: orders.length,
      totalRevenue: payments.total,
      completedPayments: payments.completed,
      pendingPayments: payments.pending,
      statusCounts,
    };
  }, [orders]);

  return (
    <div className="min-h-screen bg-[#f4f6f9] py-8">
      <style>{`@media print { .no-print { display: none !important; } .report-container { box-shadow: none !important; width: 100% !important; } .bg-[#f4f6f9] { background: white !important; } }`}</style>
      <div className="mx-auto w-[90%] max-w-5xl bg-white p-8 shadow-[0_0_20px_rgba(0,0,0,0.08)] report-container">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-semibold text-[#2c3e50]">
            E-Commerce Website Report
          </h1>
          <p className="mt-3 text-base text-gray-600">
            <strong>Submitted By:</strong> Your Name
          </p>
          <p className="text-base text-gray-600">
            <strong>Course:</strong> Your Course
          </p>
          <p className="text-base text-gray-600">
            <strong>Date:</strong> 2026
          </p>
        </div>

        <div className="mb-10 flex flex-col items-center justify-center gap-2 sm:flex-row sm:justify-center no-print">
          <button
            onClick={handlePrint}
            className="rounded-sm border border-blue-600 bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Print Report
          </button>
          <button
            onClick={handleDownloadPdf}
            className="rounded-sm border border-gray-300 bg-white px-5 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
          >
            Download PDF
          </button>
        </div>

        <div ref={reportRef}>
          <section className="mb-8">
            <h2 className="mb-3 text-2xl font-semibold text-[#2c3e50]">1. Introduction</h2>
            <p className="text-gray-700 leading-7">
              An eCommerce website is an online platform that allows users to buy and sell products over the internet.
              This project focuses on building a <span className="text-blue-600 font-semibold">user-friendly and responsive</span> website.
            </p>
          </section>

          <section className="mb-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-gray-200 bg-gray-50 p-5">
              <h3 className="mb-3 text-xl font-semibold text-[#2c3e50]">Report Summary</h3>
              <p className="text-gray-700">This report aggregates admin order data and project features into a single dashboard page.</p>
            </div>
            <div className="rounded-lg border border-gray-200 bg-gray-50 p-5">
              <h3 className="mb-3 text-xl font-semibold text-[#2c3e50]">Report Status</h3>
              <p className="text-gray-700">Orders loaded: {loading ? "Loading..." : orders.length}</p>
              {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
            </div>
          </section>

          <section className="mb-8">
            <h2 className="mb-3 text-2xl font-semibold text-[#2c3e50]">2. Order Analytics</h2>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-lg border border-gray-200 bg-white p-5">
                <p className="text-sm text-gray-500">Total Orders</p>
                <p className="mt-2 text-3xl font-bold text-[#2c3e50]">{stats.totalOrders}</p>
              </div>
              <div className="rounded-lg border border-gray-200 bg-white p-5">
                <p className="text-sm text-gray-500">Completed Payments</p>
                <p className="mt-2 text-3xl font-bold text-[#2c3e50]">{stats.completedPayments}</p>
              </div>
              <div className="rounded-lg border border-gray-200 bg-white p-5">
                <p className="text-sm text-gray-500">Pending Payments</p>
                <p className="mt-2 text-3xl font-bold text-[#2c3e50]">{stats.pendingPayments}</p>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="mb-3 text-2xl font-semibold text-[#2c3e50]">3. Revenue Overview</h2>
            <div className="rounded-lg border border-gray-200 bg-white p-5">
              <p className="text-sm text-gray-500">Total revenue from orders</p>
              <p className="mt-2 text-3xl font-bold text-[#2c3e50]">${stats.totalRevenue.toFixed(2)}</p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="mb-3 text-2xl font-semibold text-[#2c3e50]">4. Order Status Breakdown</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {Object.entries(stats.statusCounts).map(([status, count]) => (
                <div key={status} className="rounded-lg border border-gray-200 bg-white p-5">
                  <p className="text-sm text-gray-500">{status}</p>
                  <p className="mt-2 text-2xl font-bold text-[#2c3e50]">{count}</p>
                </div>
              ))}
              {Object.keys(stats.statusCounts).length === 0 && (
                <div className="rounded-lg border border-gray-200 bg-white p-5 text-gray-500">
                  No orders data available yet.
                </div>
              )}
            </div>
          </section>

          <section className="mb-8">
            <h2 className="mb-3 text-2xl font-semibold text-[#2c3e50]">5. Top Recent Orders</h2>
            <div className="space-y-4">
              {orders.slice(0, 5).map((order) => (
                <div key={order._id} className="rounded-lg border border-gray-200 bg-white p-5">
                  <p className="font-semibold text-[#2c3e50]">Order #{order._id}</p>
                  <p className="text-sm text-gray-500">Date: {new Date(order.date).toLocaleString()}</p>
                  <p className="mt-2 text-gray-700">Items: {order.items.length}</p>
                  <p className="text-gray-700">Amount: ${order.amount}</p>
                  <p className="text-gray-700">Status: {order.status}</p>
                </div>
              ))}
              {orders.length === 0 && (
                <div className="rounded-lg border border-gray-200 bg-white p-5 text-gray-500">
                  No recent orders to display.
                </div>
              )}
            </div>
          </section>

          <section className="mb-8">
            <h2 className="mb-3 text-2xl font-semibold text-[#2c3e50]">6. Project Details</h2>
            <ul className="list-disc space-y-2 pl-6 text-gray-700">
              <li>Frontend: React, Tailwind CSS</li>
              <li>Backend: Node.js</li>
              <li>Database: MongoDB</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="mb-3 text-2xl font-semibold text-[#2c3e50]">7. Conclusion</h2>
            <p className="text-gray-700 leading-7">
              The eCommerce website improves the shopping experience by making it easy, fast, and accessible.
            </p>
          </section>

          <div className="border-t pt-6 text-center text-sm text-gray-500">
            © 2026 E-Commerce Project
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectReport;
