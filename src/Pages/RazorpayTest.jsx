import { useEffect } from "react";

export default function RazorpayTest() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const handlePayment = async () => {
    try {
      const res = await fetch("http://localhost:3000/create-order", { method: "POST" });

      console.log("Backend response status:", res.status);
      const order = await res.json();
      console.log("Order response from backend:", order);

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY,
        amount: order.amount,
        currency: order.currency,
        order_id: order.id,
        name: "OMS Test Payment",
        handler: function (response) {
          alert("Payment successful!");
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (err) {
      console.error("Frontend error:", err);
      alert("Failed to create order");
    }
  };

  return <button onClick={handlePayment}>Confirm Payment ₹250</button>;
}
