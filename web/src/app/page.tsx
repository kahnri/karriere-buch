import React from "react";

const MESSAGES = [
  {
    code: "TR",
    title: "Yapım Aşamasında",
    subtitle: "Bu sayfa şu anda yapım aşamasındadır.",
  },
  {
    code: "DE",
    title: "Im Aufbau",
    subtitle: "Diese Seite befindet sich derzeit im Aufbau.",
  },
  {
    code: "EN",
    title: "Under Construction",
    subtitle: "This page is currently under construction.",
  },
  {
    code: "FR",
    title: "En construction",
    subtitle: "Ce site est actuellement en cours de construction.",
  },
];

export default function UnderConstructionPage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-16 bg-[#FAF9F6] text-[#141413] dark:bg-[#10100F] dark:text-[#F2F1ED]">
      <div className="w-full max-w-xl space-y-8">
        <div className="space-y-2 border-b border-stone-200 dark:border-stone-800 pb-6">
          <p className="font-mono text-xs uppercase tracking-widest text-stone-400">
            karrierebuch.app
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            Karriere<span className="text-[#D92D20]">Buch</span>
          </h1>
        </div>

        <div className="divide-y divide-stone-200 dark:divide-stone-800 border-b border-stone-200 dark:border-stone-800">
          {MESSAGES.map((item) => (
            <div
              key={item.code}
              className="py-4 flex items-baseline gap-4"
            >
              <span className="font-mono text-xs font-semibold text-[#D92D20] w-8 shrink-0">
                {item.code}
              </span>
              <div className="space-y-0.5">
                <p className="text-sm sm:text-base font-medium">{item.title}</p>
                <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-stone-500">
          <span>Developer · Geliştirici · Entwickler</span>
          <a
            href="https://kaganbagdemir.de"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#141413] dark:text-stone-200 underline underline-offset-4 hover:text-[#D92D20] transition-colors"
          >
            kaganbagdemir.de ↗
          </a>
        </footer>
      </div>
    </main>
  );
}
