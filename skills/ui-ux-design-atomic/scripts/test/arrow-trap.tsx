export function ArrowTrap({ show, open, go }: { show: () => void; open: () => void; go: () => void }) {
  return (
    <main>
      <div onMouseEnter={() => show()} onClick={open}>Open</div>
      <img onLoad={() => go()} src="a.png" />
    </main>
  );
}
