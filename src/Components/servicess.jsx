const Services = ({ onBookClick }) => {
  const serviceList = [
    { id: 1, name: "Web Audit", price: "999" },
    { id: 2, name: "SEO Package", price: "1999" }
  ];

  return (
    <section>
      {serviceList.map(item => (
        <div key={item.id} className="service-card">
          <h3>{item.name}</h3>
          <p>₹{item.price}</p>
          <button onClick={() => onBookClick(item.name, item.price)}>
            Select Product
          </button>
        </div>
      ))}
    </section>
  );
};