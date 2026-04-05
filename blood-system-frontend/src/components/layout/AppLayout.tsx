import Sidebar from "./Sidebar";

export default function AppLayout({ children }: any) {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-6 bg-gray-50 dark:bg-black min-h-screen">
        {children}
      </div>
    </div>
  );
}