import React, { useState } from 'react';

export const BookingModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });

  const handlePay = async () => {
    const res = await fetch('/create-order', { method: 'POST' });
    const order = await res.json();

    const options = {
      key: "YOUR_RAZORPAY_KEY",
      amount: order.amount,
      handler: (res) => alert("Success! Check email for OTP."),
      modal: {
        ondismiss: () => {
          // Send "Payment Dropped" email if they close the window
          fetch('/payment-dropped', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ email: formData.email, name: formData.name })
          });
        }
      },
      prefill: { name: formData.name, email: formData.email, contact: formData.phone }
    };
    new window.Razorpay(options).open();
  };

  return (
    <>
      <button onClick={() => setIsOpen(true)} className="bg-orange-500 px-6 py-2 rounded-full text-white font-bold">
        Book Now @ ₹299
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-4">
          <div className="bg-slate-900 p-8 rounded-2xl w-full max-w-md border border-slate-700">
            <h2 className="text-white text-2xl font-bold mb-4">Complete Booking</h2>
            <input className="w-full mb-3 p-3 rounded bg-slate-800 text-white" placeholder="Name" onChange={e => setFormData({...formData, name: e.target.value})} />
            <input className="w-full mb-3 p-3 rounded bg-slate-800 text-white" placeholder="Email" onChange={e => setFormData({...formData, email: e.target.value})} />
            <input className="w-full mb-6 p-3 rounded bg-slate-800 text-white" placeholder="Phone" onChange={e => setFormData({...formData, phone: e.target.value})} />
            <button onClick={handlePay} className="w-full bg-orange-600 py-3 rounded-xl text-white font-bold">Pay ₹299</button>
          </div>
        </div>
      )}
    </>
  );
};