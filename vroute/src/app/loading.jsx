
export default function Loading() {
    return (
        <div className="fixed inset-0 z-[9999] flex min-h-screen items-center justify-center bg-white">
            <div className="flex flex-col items-center gap-8">

                {/* VROUTE Logo */}
                <h1 className="text-4xl font-bold tracking-wider text-[#1C325F] sm:text-5xl">
                    VROUTE
                </h1>

                {/* Loading Animation */}
                <div className="relative flex items-center justify-center">
                    <div className="h-16 w-16 animate-spin rounded-full border-4 border-[#1C325F]/15 border-t-[#BF1021]" />

                    <div className="absolute h-3 w-3 rounded-full bg-[#1C325F]" />
                </div>

                {/* Loading Text */}
                <p className="animate-pulse text-sm font-medium tracking-[3px] text-[#3B507B]">
                    LOADING...
                </p>

            </div>
        </div>
    );
}
