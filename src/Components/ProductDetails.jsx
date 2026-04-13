// import React from 'react'
// import { useSelector } from 'react-redux';
// import { useParams } from 'react-router-dom'

// function ProductDetails() {

//     const {id} = useParams();

//     const {products} = useSelector(state=>state.products);

//     const filterproduct = products.filter(item=>item.id === id)

//   return (
//     <div>
//         {filterproduct.map(item=>
//             <div key={item.id}>
//                  <img src={item.images} alt={item.title} />
                 
//             </div>
//         )}
      
//     </div>
//   )
// }

// export default ProductDetails

import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { addtocart } from "../store/CounterSlice";

function ProductDetails() {
  const { id } = useParams();
  const numericId = Number(id); // ✅ convert to number

  const { products, loading } = useSelector((state) => state.products);
  const dispatch = useDispatch();

  const product = products.find((item) => item.id === numericId); // ✅

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-200">
        Loading...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 text-slate-200">
        <p className="mb-4 text-sm">Product not found.</p>
        <Link
          to="/product"
          className="rounded-lg bg-emerald-500 px-3 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
        >
          Back to products
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10">
      <div className="max-w-4xl mx-auto">
        <Link
          to="/product"
          className="mb-4 inline-flex items-center gap-2 text-xs text-slate-400 hover:text-emerald-400"
        >
          ← Back to products
        </Link>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Image */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/90 shadow-[0_18px_40px_rgba(15,23,42,0.9)] overflow-hidden">
            <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
              <img
                src={product.images?.[0]}
                alt={product.title}
                className="h-full w-full object-cover"
              />
              <span className="absolute left-3 top-3 rounded-full bg-emerald-500/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-950 shadow-sm">
                {product.category}
              </span>
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col gap-3">
            <h1 className="text-xl md:text-2xl font-bold text-slate-50">
              {product.title}
            </h1>

            <p className="text-xs text-slate-400">
              Brand: <span className="text-slate-200">{product.brand}</span>
            </p>

            <p className="text-sm text-slate-300">{product.description}</p>

            <div className="mt-2 flex items-center gap-3 text-sm">
              <span className="inline-flex items-center rounded-full bg-slate-800 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
                ★ {product.rating}
              </span>
              <span className="text-[11px] text-slate-500">
                {product.stock} in stock
              </span>
            </div>

            <p className="mt-2 text-2xl font-bold text-emerald-400">
              ${product.price}
            </p>

            <div className="mt-4 flex gap-3">
              <button  onClick={() => dispatch(addtocart(product))} className="flex-1 rounded-lg bg-emerald-500 text-xs font-semibold text-slate-950 py-2 hover:bg-emerald-400 active:scale-95 transition">
                Add to Cart
              </button>
              <button className="rounded-lg border border-slate-700 bg-slate-900 text-xs font-semibold text-slate-200 px-4 py-2 hover:bg-slate-800 active:scale-95 transition">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
