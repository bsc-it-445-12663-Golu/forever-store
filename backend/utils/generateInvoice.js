import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";

const generateInvoice = (order, user) => {
  try {
    // ✅ FIXED PATH
    const invoiceDir = path.join(process.cwd(), "invoices");

    // ✅ Create folder if not exists
    if (!fs.existsSync(invoiceDir)) {
      fs.mkdirSync(invoiceDir, { recursive: true });
    }

    const filePath = path.join(
      invoiceDir,
      `invoice_${order._id}.pdf`
    );

    const doc = new PDFDocument();
    const stream = fs.createWriteStream(filePath);

    stream.on("error", (err) => {
      console.log("File Write Error:", err.message);
    });

    doc.pipe(stream);

    doc.fontSize(20).text("Invoice", { align: "center" });

    doc.moveDown();
    doc.text(`Order ID: ${order._id}`);
    doc.text(`Customer: ${user?.name || "N/A"}`);
    doc.text(`Email: ${user?.email || "N/A"}`);

    doc.moveDown();
    doc.text("Items:");

    order.items.forEach((item) => {
      doc.text(`${item.name} - ${item.quantity} x $${item.price}`);
    });

    doc.moveDown();
    doc.text(`Total: $${order.amount}`);

    doc.end();

    return filePath;
  } catch (error) {
    console.log("Invoice Error:", error.message);
  }
};

export default generateInvoice;