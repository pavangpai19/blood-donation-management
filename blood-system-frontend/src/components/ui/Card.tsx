export default function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="p-4 rounded-2xl shadow-sm bg-white dark:bg-gray-900 border dark:border-gray-800">
      {children}
    </div>
  );
}