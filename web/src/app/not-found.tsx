import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F4F5F8] dark:bg-[#0F1115] text-[#111827] dark:text-[#F3F4F6] px-4">
      <div className="text-center space-y-4 max-w-md">
        <h1 className="text-6xl font-black text-[#E5322D]">404</h1>
        <h2 className="text-2xl font-bold tracking-tight">Seite nicht gefunden</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Die gesuchte Seite existiert leider nicht oder wurde verschoben.
        </p>
        <div className="pt-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#E5322D] hover:bg-[#D42A25] text-white font-bold text-sm shadow-md transition-all cursor-pointer"
          >
            Zur Startseite
          </Link>
        </div>
      </div>
    </div>
  );
}
