import { createContext, useContext, useEffect, useState } from 'react';

const ToastCtx = createContext({ notify: () => {} });

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  function notify(message, type = 'success') {
    const id = Math.random().toString(36).slice(2);
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => dismiss(id), 3000);
  }
  function dismiss(id) {
    setToasts((t) => t.filter((x) => x.id !== id));
  }
  return (
    <ToastCtx.Provider value={{ notify }}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 grid gap-2">
        {toasts.map((t) => (
          <div key={t.id} className={`px-4 py-2 rounded-md text-white shadow ${t.type === 'error' ? 'bg-red-600' : 'bg-emerald-600'}`}>{t.message}</div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

export function useToast() {
  return useContext(ToastCtx);
}


