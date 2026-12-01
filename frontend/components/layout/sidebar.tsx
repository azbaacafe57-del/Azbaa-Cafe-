import Link from 'next/link';
const items = ['dashboard','pos','orders','menu','customers','inventory','employees','reports','settings','online-ordering','kitchen','tables'];
export function Sidebar() {
  return <aside className="glass p-4 w-64 hidden lg:block">{items.map(i => <Link key={i} className="block py-2 capitalize" href={`/${i}`}>{i.replace('-', ' ')}</Link>)}</aside>;
}
