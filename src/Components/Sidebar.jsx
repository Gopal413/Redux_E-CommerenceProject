import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logOut } from "../store/CounterSlice";

const Sidebar = () => {
  const baseLink =
    "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors";
  const activeClass =
    "bg-emerald-500/10 text-emerald-400 border border-emerald-500/40";
  const inactiveClass =
    "text-slate-300 hover:text-emerald-300 hover:bg-slate-800/70 border border-transparent";
    const dispatch = useDispatch();
    const {cartItems} = useSelector(state=>state.products);
    console.log("total",cartItems.length)
    const total = cartItems.length;

  return (
    <aside className="min-h-screen w-56 bg-slate-950 border-r border-slate-800 px-3 py-6 flex flex-col">
      {/* Logo / Title */}
      <div className="mb-8 px-2">
        <p className="text-sm font-semibold tracking-wide text-slate-100">
          Redux Shop
        </p>
        <p className="text-[11px] text-slate-500">Admin panel</p>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-1.5">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `${baseLink} ${isActive ? activeClass : inactiveClass}`
          }
          end
        >
          Home
        </NavLink>

        <NavLink
          to="/product"
          className={({ isActive }) =>
            `${baseLink} ${isActive ? activeClass : inactiveClass}`
          }
        >
          Product
        </NavLink>

        <NavLink
          to="/cart"
          className={({ isActive }) =>
            `${baseLink} ${isActive ? activeClass : inactiveClass}`
          }
        >
          Order
        </NavLink>
        <span className={`${total >0 && 'absolute top-46 text-center text-sm w-6 h-6 left-17  bg-green-700 border rounded-[40%]' }`}>
            {total !==0 && total}
            </span>

        <NavLink
          to="/"
          onClick={()=>dispatch(logOut())}
          className={({ isActive }) =>
            `${baseLink} ${isActive ? activeClass : inactiveClass}`
          }
        >
          <span >Logout</span>
        </NavLink>
      </nav>

      {/* Bottom section (optional) */}
      <div className="mt-auto px-2 pt-6 text-[11px] text-slate-500">
        <p>Logged in as</p>
        <p className="text-slate-300 font-medium">you@example.com</p>
      </div>
    </aside>
  );
};

export default Sidebar;
