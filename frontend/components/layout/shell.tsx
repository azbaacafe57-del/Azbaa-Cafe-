import { ReactNode } from 'react';
import { Sidebar } from './sidebar';
export function Shell({ title, children }: { title: string, children: ReactNode }) {
  return <main className="p-4 min-h-screen"><div className="flex gap-4"><Sidebar /><section className="flex-1"><h1 className="text-3xl font-bold mb-4">{title}</h1>{children}</section></div></main>;
}
