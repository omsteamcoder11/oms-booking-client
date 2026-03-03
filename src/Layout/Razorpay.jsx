const loadRazorpay = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export default function RazorpayTest() {
  const payNow = async () => {
    console.log("Frontend key:", import.meta.env.VITE_RAZORPAY_KEY);

    const loaded = await loadRazorpay();
    if (!loaded) {
      alert("Razorpay script failed");
      return;
    }

    const res = await fetch("http://localhost:3000/create-order", {
      method: "POST",
    });

    const order = await res.json();
    console.log("Order:", order);

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY,
      amount: order.amount,
      currency: "INR",
      name: "OMS Test",
      description: "Test Payment",
      order_id: order.id,
      handler: function (response) {
        alert("PAYMENT SUCCESS 🎉");
        console.log(response);
      },
      theme: {
        color: "#f97316",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div style={{ padding: 60 }}>
      <h2>Razorpay Final Test</h2>
      <button
        onClick={payNow}
        style={{
          padding: 16,
          fontSize: 18,
          background: "#f97316",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        Pay ₹250
      </button>
    </div>
  );
}
