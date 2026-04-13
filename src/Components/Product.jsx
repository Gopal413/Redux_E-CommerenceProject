// import React, { useEffect, useMemo, useState } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { addtocart, fetchproduct } from '../store/CounterSlice'
// import { Link } from 'react-router-dom';

// function ProductList() {
//     const [searchdata,setSearchData] = useState("")
//     const dispatch = useDispatch()
//     const { products,loading } = useSelector((state)=>state.products);

//     useEffect(()=>{
//         dispatch(fetchproduct("https://dummyjson.com/products"))
//     },[])

//     const caterory =["All",...new Set(products.map((r)=>r.category).filter(Boolean))];
//     console.log("cat",caterory)

//     const [selectedCategory, setSelectedCategory] = useState("All");

//     const filterproduct = useMemo(()=>{
//       let list = products;

//       if(selectedCategory !== "All"){
//         list =list.filter((item)=>item.category === selectedCategory)
//       }

//       const query = (searchdata || "").trim().toLowerCase();

//       if(query.trim()){
//         //const s = searchdata.toLowerCase();
//         list =list.filter((s)=>(s.title ||"").toLowerCase().includes(query))
//       }
//       return list
//     },[products,searchdata,selectedCategory])

//   return (
//     <div>
//       <h2>welcome to products </h2>
//       {loading && (<p>Loading....</p>)}
//       <div className='flex justify-between'>
//       {caterory.map((item,index)=>
//         <button onClick={()=>setSelectedCategory(item)}  className={"All" === selectedCategory ? "bg-emerald-500 text-black" : "bg-slate-800 text-white"}>
//           {item}
//         </button>
//       )}
//        <input type="text" placeholder='Search....' onChange={(e)=>setSearchData(e.target.value)} />
//       </div>
//        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
//       {filterproduct.map((item) => (
//         <div
//           key={item.id}
//           className="group flex flex-col rounded-2xl border border-slate-800 bg-slate-900/90 shadow-[0_18px_40px_rgba(15,23,42,0.9)] overflow-hidden hover:border-emerald-500/70 hover:shadow-[0_22px_60px_rgba(16,185,129,0.35)] transition-all duration-300"
//         >
//           {/* Image */}
//           <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
//             <img
//               src={item.thumbnail}
//               alt={item.title}
//               className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
//             />
//             <span className="absolute left-3 top-3 rounded-full bg-emerald-500/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-950 shadow-sm">
//               {item.category}
//             </span>
//           </div>

//           {/* Content */}
//           <div className="flex flex-1 flex-col gap-2 px-4 py-3.5">
//             <p className="line-clamp-2 text-sm font-semibold text-slate-50">
//               {item.title}
//             </p>

//             <p className="text-xs text-slate-400 line-clamp-2">
//               {item.brand}
//             </p>

//             {/* Rating + Price */}
//             <div className="mt-2 flex items-center justify-between">
//               <div className="flex items-center gap-1.5">
//                 <span className="inline-flex items-center rounded-full bg-slate-800 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
//                   ★ {item.rating}
//                 </span>
//                 <span className="text-[11px] text-slate-500">
//                   {item.stock} in stock
//                 </span>
//               </div>
//               <p className="text-lg font-bold text-emerald-400">
//                 ${item.price}
//               </p>
//             </div>
//           </div>

//           {/* Bottom actions */}
//           <div className="flex gap-2 border-t border-slate-800 px-4 py-3">
//             <button onClick={()=>{ console.log("cartdata",item);dispatch(addtocart(item))}} className="flex-1 rounded-lg bg-emerald-500 text-xs font-semibold text-slate-950 py-2 hover:bg-emerald-400 active:scale-95 transition">
//               Add to Cart
//             </button>
//             <Link to="/cart">
//             <button  className="rounded-lg border border-slate-700 bg-slate-900 text-xs font-semibold text-slate-200 px-3 py-2 hover:bg-slate-800 active:scale-95 transition">
//               Details
//             </button>
//             </Link>
//           </div>
//         </div>
//       ))}
//     </div>
//     </div>
//   )
// }

// export default ProductList


import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addtocart, fetchproduct } from "../store/CounterSlice";
import { Link } from "react-router-dom";
import Pagination from "./Pagination";

function ProductList() {
  const [searchdata, setSearchData] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [page,setPage] = useState(1);
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchproduct("https://dummyjson.com/products"));
  }, [dispatch]);

  const categories = ["All", ...new Set(products.map(r => r.category).filter(Boolean))];

  const limit = 8;
  const offset = (page-1) * limit;

  const filteredProducts = useMemo(() => {
    let list = products;

    if (selectedCategory !== "All") {
      list = list.filter((item) => item.category === selectedCategory);
    }

    const query = (searchdata || "").trim().toLowerCase();
    if (query) {
      list = list.filter((s) =>
        (s.title || "").toLowerCase().includes(query)
      );
    }

    return list.slice(offset,offset+limit);
  }, [products, searchdata, selectedCategory,page,limit,offset]);

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-50">
              Products
            </h2>
            <p className="text-sm text-slate-400">
             DummyJSON Products
            </p>
          </div>

          {/* Search */}
          <div className="w-full sm:w-64">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchdata}
                onChange={(e) => setSearchData(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 pl-9 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              />
              <span className="pointer-events-none absolute inset-y-0 left-2 flex items-center text-slate-500 text-xs">
                🔍
              </span>
            </div>
          </div>
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = cat === selectedCategory;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={[
                  "px-3 py-1.5 rounded-full text-xs font-medium border transition-all",
                  isActive
                    ? "bg-emerald-500 text-slate-950 border-emerald-500 shadow-[0_10px_30px_rgba(16,185,129,0.35)]"
                    : "bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-emerald-300",
                ].join(" ")}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Loading state */}
        {loading && (
          <p className="text-sm text-slate-400">Loading products...</p>
        )}

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col rounded-2xl border border-slate-800 bg-slate-900/90 shadow-[0_18px_40px_rgba(15,23,42,0.9)] overflow-hidden hover:border-emerald-500/70 hover:shadow-[0_22px_60px_rgba(16,185,129,0.35)] transition-all duration-300"
            >
              {/* Image */}
              <div className="relative aspect-[4/2] overflow-hidden bg-slate-900">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-emerald-500/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-950 shadow-sm">
                  {item.category}
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col gap-2 px-4 py-3.5">
                <p className="line-clamp-2 text-sm font-semibold text-slate-50">
                  {item.title}
                </p>

                <p className="text-xs text-slate-400 line-clamp-2">
                  {item.brand}
                </p>

                {/* Rating + Price */}
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex items-center rounded-full bg-slate-800 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
                      ★ {item.rating}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      {item.stock} in stock
                    </span>
                  </div>
                  <p className="text-lg font-bold text-emerald-400">
                    ${item.price}
                  </p>
                </div>
              </div>

              {/* Bottom actions */}
              <div className="flex gap-2 border-t border-slate-800 px-4 py-3">
                <button
                  onClick={() => dispatch(addtocart(item))}
                  className="flex-1 rounded-lg bg-emerald-500 text-xs font-semibold text-slate-950 py-2 hover:bg-emerald-400 active:scale-95 transition"
                >
                  Add to Cart
                </button>
                <Link to={`/details/${item.id}`}>
                  <button className="rounded-lg border border-slate-700 bg-slate-900 text-xs font-semibold text-slate-200 px-3 py-2 hover:bg-slate-800 active:scale-95 transition">
                    Details
                  </button>
                </Link>
              </div>
             
            </div>
          ))}
           <Pagination page={page} setpage={setPage} hasmore={filteredProducts.length === limit} />
          {!loading && filteredProducts.length === 0 && (
            <p className="col-span-full text-sm text-slate-400">
              No products found for this search / category.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductList;