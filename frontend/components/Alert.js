export default function Alert({ type = 'error', message }) {
  const cls = type === 'error' ? 'bg-red-50 text-red-700 ring-red-100' : 'bg-amber-50 text-amber-700 ring-amber-100';
  return (
    <div className={`rounded-md px-4 py-2 text-sm ring-1 ${cls}`}>{message}</div>
  );
}


