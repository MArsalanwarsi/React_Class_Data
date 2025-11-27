import React, { useState, useEffect } from "react";
import Cards from "../components/Cards";
const SaleCards = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <>
      <div className="grid grid-cols-6 gap-1 p-3">
        {products.map((item, idx) => (
          <Cards key={idx} title={item.title} price={item.price} image={item.image} />
        ))}
      </div>
    </>
  );
};

export default SaleCards;
