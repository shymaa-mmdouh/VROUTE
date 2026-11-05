export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] flex min-h-screen items-center justify-center bg-slate-50/90 backdrop-blur-md">
      <div className="relative flex flex-col items-center justify-center p-8">
        
        {/* Glow backdrop effect */}
        <div className="absolute -z-10 h-40 w-40 rounded-full bg-[#BF1021]/10 blur-2xl animate-pulse" />

        <div className="flex flex-col items-center gap-6 text-center">
          
          {/* VROUTE Brand Logo with subtle animation */}
          <div className="relative">
            <h1 className="text-4xl font-extrabold tracking-widest text-[#1C325F] sm:text-5xl drop-shadow-sm">
              V<span className="text-[#BF1021]">ROUTE</span>
            </h1>
          </div>

          {/* Premium Custom Loader */}
          <div className="relative my-2 flex items-center justify-center">
            {/* Outer Pulsing Ring */}
            <div className="absolute h-20 w-20 animate-ping rounded-full border border-[#BF1021]/30 opacity-75" />
            
            {/* Main Spinning Arc */}
            <div className="h-14 w-14 animate-spin rounded-full border-[3px] border-[#1C325F]/10 border-t-[#BF1021] border-r-[#1C325F]" />
            
            {/* Inner Glowing Core */}
            <div className="absolute h-3 w-3 rounded-full bg-[#1C325F] shadow-[0_0_10px_#1C325F]" />
          </div>

          {/* Bilingual Loading Text */}
          <div className="flex flex-col items-center gap-1">
            <p className="animate-pulse text-xs font-semibold tracking-[0.25em] text-[#1C325F] uppercase">
              Loading...
            </p>
            <p className="animate-pulse text-xs font-medium text-slate-500 dir-rtl">
              جاري التحميل...
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}