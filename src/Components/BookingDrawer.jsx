import React, { useState } from 'react';
import confetti from 'canvas-confetti';

const BookingDrawer = ({ isOpen, onClose, serviceName, price }) => {
  const [isPaid, setIsPaid] = useState(false);

  // THE WOW ACTION: Triggered after Razorpay Success
  const handleFinalSuccess = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 }
    });
    setIsPaid(true);
  };

  if (!isOpen) return null;

  return (
    <div className="drawer-overlay" style={overlayStyle}>
      <div className="drawer-content" style={contentStyle}>
        <button onClick={onClose} style={{float: 'right'}}>X</button>
        
        {!isPaid ? (
          <div>
            <h2>Review Your Order</h2>
            <div style={productBox}>
              <h3>{serviceName}</h3>
              <p style={{color: '#ea580c'}}>Total: ₹{price}</p>
            </div>
            
            {/* THIS BUTTON TRIGGER RAZORPAY */}
            <button 
               style={payBtn} 
               onClick={handleFinalSuccess} 
            >
              Pay Now via Razorpay
            </button>
          </div>
        ) : (
          <div style={{textAlign: 'center'}}>
            <h1>🎊 Success! 🎊</h1>
            <p>Your order for <strong>{serviceName}</strong> is confirmed.</p>
            <p>Check your WhatsApp for details.</p>
            <button onClick={onClose}>Finish</button>
          </div>
        )}
      </div>
    </div>
  );
};

// Simple Styles
const overlayStyle = { position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.7)', zIndex: 9999, display: 'flex', justifyContent: 'flex-end' };
const contentStyle = { width: '400px', height: '100%', background: '#fff', padding: '20px' };
const productBox = { border: '1px solid #ddd', padding: '15px', borderRadius: '8px', margin: '20px 0' };
const payBtn = { width: '100%', padding: '15px', background: '#000', color: '#fff', fontWeight: 'bold', cursor: 'pointer' };

export default BookingDrawer;