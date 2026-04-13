// import React from 'react'
// import Sidebar from './Sidebar'
// import { useSelector } from 'react-redux'

// function Home() {

//     const {loginstore} = useSelector(state=>state.products);

//   return (
//     <div>
//         <h2>welcome to {loginstore ? loginstore.name :"Gopal"}</h2>
       
//     </div>
//   )
// }

// export default Home


import React from "react";
import { useSelector } from "react-redux";

function Home() {
  const { loginstore } = useSelector((state) => state.products);

  const userName = loginstore?.name || "Gopal";

  // example stats – replace with real values from Redux if you have them
  const totalOrders = 8;
  const totalProducts = 100;
  const cartItems = 3;

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-50">
            Welcome back, <span className="text-emerald-400">{userName}</span>
          </h1>
          <p className="text-sm text-slate-400">
            Here’s a quick overview of your shop activity today.
          </p>
        </div>

        {/* Stats cards */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-[0_16px_40px_rgba(15,23,42,0.9)]">
            <p className="text-xs font-medium text-slate-400">Total Orders</p>
            <p className="mt-2 text-2xl font-bold text-slate-50">
              {totalOrders}
            </p>
            <p className="mt-1 text-[11px] text-emerald-400">
              +2 new orders today
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-[0_16px_40px_rgba(15,23,42,0.9)]">
            <p className="text-xs font-medium text-slate-400">
              Products Available
            </p>
            <p className="mt-2 text-2xl font-bold text-slate-50">
              {totalProducts}
            </p>
            <p className="mt-1 text-[11px] text-emerald-400">
              From DummyJSON catalog
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-[0_16px_40px_rgba(15,23,42,0.9)]">
            <p className="text-xs font-medium text-slate-400">Items in Cart</p>
            <p className="mt-2 text-2xl font-bold text-slate-50">
              {cartItems}
            </p>
            <p className="mt-1 text-[11px] text-emerald-400">
              Ready to checkout
            </p>
          </div>
        </div>

        {/* Recent activity placeholder */}
        <div className="mt-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
          <p className="text-xs font-semibold text-slate-300 mb-2">
            Recent Activity
          </p>
          <p className="text-xs text-slate-500">
            Integrate your latest orders or actions here later.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;