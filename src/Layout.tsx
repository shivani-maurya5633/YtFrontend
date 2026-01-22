import CategoryBar from "./components/Categories";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
type LayoutProps = {
  children: React.ReactNode;
};

function Layout({ children }: LayoutProps) {
  return (
    <>
     <div className="h-screen flex flex-col overflow-hidden">
  {/* Navbar fixed at top */}
  <div className="shrink-0 sticky top-0 z-50 bg-white">
    <Navbar />
  </div>

  {/* Body takes remaining height */}
  <div className="flex flex-1 overflow-hidden">
    {/* Sidebar fixed (not scrolling) */}
    <aside className="w-50 shrink-0 overflow-hidden ">
      <Sidebar />
    </aside>

    {/* Main area */}
    <main className="flex-1 min-w-0 flex flex-col overflow-hidden">
      {/* CategoryBar fixed (not scrolling) */}
      <div className="shrink-0  bg-white">
        <div className="max-w-full overflow-x-auto whitespace-nowrap">
          <CategoryBar />
        </div>
      </div>

      {/* ONLY this scrolls */}
      <section className="flex-1 overflow-y-auto p-5">
        <div className="grid grid-cols-3 gap-4">
          {children}
        </div>
      </section>
    </main>
  </div>
</div>

    </>
  );
}

export default Layout;
