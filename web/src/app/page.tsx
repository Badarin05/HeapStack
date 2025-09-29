'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMemo } from 'react';

function Tabs() {
  const pathname = usePathname();
  const items = useMemo(() => ([
    { href: '/', label: 'Home' },
    { href: '/playground', label: 'Playground' },
    { href: '/courses', label: 'Courses' },
    { href: '/visualizer', label: 'Visualizer' },
    { href: '/about', label: 'About' },
  ]), []);

  return (
    <nav className="w-full border-b border-neutral-800 bg-neutral-950/80 backdrop-blur sticky top-0 z-50">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-center justify-between h-12">
          <Link href="/" className="text-sm font-semibold">CodeLearn</Link>
          <div className="flex gap-1">
            {items.map((it) => {
              const active = pathname === it.href || (it.href !== '/' && pathname.startsWith(it.href));
              return (
                <Link
                  key={it.href}
                  href={it.href}
                  className={[
                    'px-3 py-1.5 text-sm rounded-xl transition',
                    active
                      ? 'bg-emerald-600 text-white shadow'
                      : 'text-neutral-300 hover:bg-neutral-800 hover:text-white'
                  ].join(' ')}
                >
                  {it.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <Tabs />

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold leading-tight">Learn to Code with Real Execution & Memory Visuals</h1>
            <p className="mt-3 text-neutral-300">Start with C and Java. Run code safely in the browser, step through execution, and see the stack and heap like a pro. Scale into data structures and systems as you grow.</p>
            <div className="mt-5 flex gap-3">
              <Link href="/playground" className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500">Open Playground</Link>
              <Link href="/courses" className="px-4 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700">Browse Courses</Link>
            </div>
          </div>
          <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-4">
            <div className="text-xs text-neutral-400 border-b border-neutral-800 pb-2">Preview</div>
            <div className="mt-3 grid gap-3">
              <div className="rounded-xl border border-neutral-800 p-3">
                <div className="text-xs text-neutral-400">Step Controls</div>
                <div className="mt-2 h-2 rounded bg-neutral-800"></div>
                <div className="mt-2 h-2 w-2/3 rounded bg-neutral-800"></div>
              </div>
              <div className="rounded-xl border border-neutral-800 p-3">
                <div className="text-xs text-neutral-400">Memory</div>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  <div className="h-16 rounded bg-neutral-800"/>
                  <div className="h-16 rounded bg-neutral-800"/>
                  <div className="h-16 rounded bg-neutral-800"/>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="mx-auto max-w-6xl px-4 pb-12">
        <h2 className="text-xl font-semibold">Jump in</h2>
        <div className="mt-4 grid md:grid-cols-3 gap-4">
          <Link href="/playground" className="rounded-2xl border border-neutral-800 bg-neutral-900 hover:bg-neutral-800 p-4">
            <div className="text-sm font-medium">Playground / Compiler</div>
            <p className="text-neutral-400 text-sm mt-1">Write C/Java, run in sandboxed containers. View stdout/stderr.</p>
          </Link>
          <Link href="/visualizer" className="rounded-2xl border border-neutral-800 bg-neutral-900 hover:bg-neutral-800 p-4">
            <div className="text-sm font-medium">Execution Visualizer</div>
            <p className="text-neutral-400 text-sm mt-1">Step through code, inspect call stack and heap. (Coming Week 3)</p>
          </Link>
          <Link href="/courses" className="rounded-2xl border border-neutral-800 bg-neutral-900 hover:bg-neutral-800 p-4">
            <div className="text-sm font-medium">Courses</div>
            <p className="text-neutral-400 text-sm mt-1">Beginner lessons for C & Java. Data structures coming soon.</p>
          </Link>
        </div>
      </section>

      <footer className="border-t border-neutral-800">
        <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-neutral-400 flex items-center justify-between">
          <span>© {new Date().getFullYear()} CodeLearn</span>
          <div className="flex gap-4">
            <Link href="/terms" className="hover:text-neutral-200">Terms</Link>
            <Link href="/privacy" className="hover:text-neutral-200">Privacy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
