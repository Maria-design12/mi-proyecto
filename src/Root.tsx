

import { Header } from "./components/Header";

import { Outlet } from "react-router";

export default function Root() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Outlet /> 
      </main>
    </div>
  );
}
