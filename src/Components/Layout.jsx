// // Layout.jsx
// import { NavLink, Outlet } from "react-router-dom";

// const Layout = () => {
//   const baseLink =
//     "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors";
//   const activeClass =
//     "bg-emerald-500/10 text-emerald-400 border border-emerald-500/40";
//   const inactiveClass =
//     "text-slate-300 hover:text-emerald-300 hover:bg-slate-800/70 border border-transparent";

//   return (
//     <div className="flex min-h-screen bg-slate-950 text-slate-100">
//       {/* Sidebar */}
//       <aside className="w-56 border-r border-slate-800 px-3 py-6 flex flex-col">
//         <div className="mb-8 px-2">
//           <p className="text-sm font-semibold tracking-wide text-slate-100">
//             Redux Shop
//           </p>
//           <p className="text-[11px] text-slate-500">Dashboard</p>
//         </div>

//         <nav className="flex flex-col gap-1.5">
//           <NavLink
//             to="/"
//             end
//             className={({ isActive }) =>
//               `${baseLink} ${isActive ? activeClass : inactiveClass}`
//             }
//           >
//             Home
//           </NavLink>

//           <NavLink
//             to="/product"
//             className={({ isActive }) =>
//               `${baseLink} ${isActive ? activeClass : inactiveClass}`
//             }
//           >
//             Product
//           </NavLink>

//           <NavLink
//             to="/cart"
//             className={({ isActive }) =>
//               `${baseLink} ${isActive ? activeClass : inactiveClass}`
//             }
//           >
//             Order
//           </NavLink>

//           <NavLink
//             to="/login"
//             className={({ isActive }) =>
//               `${baseLink} ${isActive ? activeClass : inactiveClass}`
//             }
//           >
//             Logout
//           </NavLink>
//         </nav>

//         <div className="mt-auto px-2 pt-6 text-[11px] text-slate-500">
//           <p>Logged in as</p>
//           <p className="text-slate-300 font-medium">you@example.com</p>
//         </div>
//       </aside>

//       {/* Main content area */}
//       <main className="flex-1 bg-slate-900/60">
//         <div className="mx-auto max-w-6xl px-4 py-6">
//           <Outlet />
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Layout;

// Layout.jsx
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";


const Layout = () => {

  return (
    <div className="flex min-h-screen bg-slate-750 text-slate-100">
      <Sidebar />   {/* <-- sidebar called here */}

      <main className="flex-1 bg-slate-900/60">
        <div className="mx-auto max-w-6xl px-4 py-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;

