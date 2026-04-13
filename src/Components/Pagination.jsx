// import React from 'react'

// function Pagination(props) {
//     const {page,setpage,hasmore} = props;
//   return (
//     <div>
//         <button onClick={()=>setpage(page-1)}>prev</button>
//         <span>{page}</span>
//         <button onClick={()=>setpage(page+1)}>next</button>
      
//     </div>
//   )
// }

// export default Pagination


function Pagination({ page, setpage, hasmore }) {
  const handlePrev = () => {
    if (page > 1) setpage(page - 1);
  };

  const handleNext = () => {
    if (hasmore) setpage(page + 1);
  };

  return (
    <div className="mt-6 flex items-center justify-center gap-4 text-sm">
      <button
        onClick={handlePrev}
        disabled={page === 1}
        className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-800 active:scale-95 transition"
      >
        ← Prev
      </button>

      <span className="flex items-center gap-1 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-slate-200 border border-slate-700">
        Page <span className="ml-2 text-emerald-400">{page}</span>
      </span>

      <button
        onClick={handleNext}
        disabled={!hasmore}
        className="inline-flex items-center gap-1 rounded-lg border border-emerald-500 bg-emerald-500 px-3 py-1.5 text-xs font-medium text-slate-950 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-emerald-400 active:scale-95 transition"
      >
        Next →
      </button>
    </div>
  );
}

export default Pagination;
