import React, { useContext, useEffect } from "react";
import { ShopContext } from "../contexts/ShopContext";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const Verify = () => {
  const { navigate, setCartItems, backendUrl, token } =
    useContext(ShopContext);

  const [searchParams] = useSearchParams();

  const success = searchParams.get("success");
  const orderId = searchParams.get("orderId");

  const verifyPayment = async () => {
    try {
      if (!token) return;

      // ✅ get userId from localStorage
      const userId = localStorage.getItem("userId");

      if (!userId) {
        toast.error("User not found. Please login again.");
        navigate("/login");
        return;
      }

      const response = await axios.post(
        `${backendUrl}/api/order/verifyStripe`,
        {
          success,
          orderId,
          userId, // ✅ FIXED (important)
        },
        {
          headers: { token },
        }
      );

      if (response.data.success) {
        setCartItems({});
        toast.success("Payment Verified ✅");
        navigate("/orders");
      } else {
        toast.error("Payment Failed ❌");
        navigate("/cart");
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
      navigate("/cart");
    }
  };

  useEffect(() => {
    verifyPayment();
  }, [token, success, orderId]); // ✅ FIXED dependencies

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Verifying Payment...</h2>
    </div>
  );
};

export default Verify;