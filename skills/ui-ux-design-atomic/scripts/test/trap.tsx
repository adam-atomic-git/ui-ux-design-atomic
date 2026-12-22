export function Card({ items }: { items: string[] }) {
  const ok = items.length > 0 ? "yes" : "no";
  return (
    <div className="uppercase tracking-widest bg-gradient-to-r from-purple-500 to-pink-500">
      <span onClick={() => go()}>{ok}</span>
      {items.map((i) => <p key={i}>{i}</p>)}
    </div>
  );
}
