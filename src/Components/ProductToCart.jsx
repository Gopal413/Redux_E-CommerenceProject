import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { removeItem, updateItem } from '../store/CounterSlice'

function ProductToCart() {

  const {cartItems} = useSelector(state=>state.products)
  const dispatch = useDispatch();
  console.log("addtocart" ,cartItems)

  const total = cartItems.reduce((sum,item)=>sum+item.price*item.quantity,0)

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Back link */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-emerald-400 transition-colors"
        >
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-slate-700 text-[10px]">
            ←
          </span>
          Back to products
        </Link>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-50">
              Your Cart
            </h2>
            <p className="text-sm text-slate-400">
              {cartItems.length === 0
                ? "You have no items in your cart yet."
                : `You have ${cartItems.length} item${
                    cartItems.length > 1 ? "s" : ""
                  } in your cart.`}
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
          {/* Items */}
          <div className="space-y-4">
            {cartItems.length === 0 ? (
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 px-4 py-8 text-center text-slate-400">
                Your cart is empty. Add some products to get started.
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 divide-y divide-slate-800">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col sm:flex-row sm:items-center gap-4 px-4 py-3"
                  >
                    {/* Thumbnail */}
                    {item.thumbnail && (
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="h-16 w-16 rounded-xl object-cover border border-slate-800 bg-slate-900"
                      />
                    )}

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-50 truncate">
                        {item.title}
                      </p>
                      {item.brand && (
                        <p className="text-xs text-slate-400">
                          {item.brand}
                        </p>
                      )}
                      <p className="mt-1 text-sm font-semibold text-emerald-400">
                        ${item.price}
                      </p>
                    </div>

                    {/* Quantity + Remove */}
                    <div className="flex flex-col items-end gap-2">
                      {/* + / - controls */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            dispatch(updateItem({id:item.id,type:"DEC"}))
                          }
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-200 text-sm hover:bg-slate-800 active:scale-95 transition"
                        >
                          -
                        </button>
                        <span className="min-w-[2.5rem] text-center rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            dispatch(updateItem({id:item.id,type:"INC"}))
                          }
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-500 bg-emerald-500 text-slate-950 text-sm hover:bg-emerald-400 active:scale-95 transition"
                        >
                          +
                        </button>
                      </div>

                      {/* Remove */}
                      <button
                        onClick={() =>
                          dispatch(removeItem(item.id))
                        }
                        className="text-[11px] text-slate-500 hover:text-rose-400 transition"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Summary */}
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-[0_18px_40px_rgba(15,23,42,0.9)]">
              <h3 className="text-sm font-semibold text-slate-100 mb-3">
                Order Summary
              </h3>
              <div className="space-y-2 text-sm text-slate-300">
                <div className="flex justify-between">
                  <span>Items</span>
                  <span>{cartItems.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              <button
                disabled={cartItems.length === 0}
                className="mt-4 w-full rounded-xl bg-emerald-500 py-2.5 text-xs font-semibold text-slate-950 hover:bg-emerald-400 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductToCart
