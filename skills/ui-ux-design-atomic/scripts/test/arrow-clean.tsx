export function ArrowClean({ setReady }: { setReady: (v: boolean) => void }) {
  return (
    <img onLoad={() => setReady(true)} src="a.png" alt="Bread" width={400} height={300} />
  );
}
