'use client';
import { useEffect, useRef, useState } from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './store';  // ✅ Use persistor!

export default function ReduxProviders({
  children
}: {
  children: React.ReactNode;
}) {
  const [isHydrated, setIsHydrated] = useState(false);
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    setIsHydrated(true);
  }, []);

  if (!mounted.current) {
    // ✅ SSR: Render nothing (empty shell)
    return null;
  }

  // ✅ Client: Render with Redux Persist
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        {children}
      </PersistGate>
    </Provider>
  );
}
