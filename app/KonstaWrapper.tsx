// app/KonstaProvider.tsx
"use client";

import { App, KonstaProvider } from 'konsta/react';
import "konsta/react/theme.css";

export default function KonstaWrapper({ children }: { children: React.ReactNode }) {
  return (
    <KonstaProvider>

      <App theme='parent' >
        {children}
      </App>
    </KonstaProvider>
  );
}
