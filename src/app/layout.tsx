import { ReactNode } from "react";

export const AppLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div>
      <header style={{ padding: 16, borderBottom: "1px solid #ddd" }}>
        <h2>TravelMate Web</h2>
      </header>

      <main style={{ padding: 16 }}>{children}</main>
    </div>
  );
};
