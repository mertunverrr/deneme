import React from "react";

const Products = () => {
  return (
    <div className="product-wrapper grid gap-4 grid-cols-card">
      <div className="product-item border hover:shadow-lg cursor-pointer transition-all select-none">
        <div>
          <img
            src="https://static.ticimax.cloud/cdn-cgi/image/width=785,quality=85/11919/uploads/urunresimleri/buyuk/granny-smith-elma-kg-1d1e9bd4.png"
            alt=""
            className="h-28 object-cover w-full border-b"
          />
        </div>
        <div className="product-info flex flex-col p-3">
          <span className="font-bold">Elma</span>
          <span>12₺</span>
        </div>
      </div>
    </div>
  );
};

export default Products;
