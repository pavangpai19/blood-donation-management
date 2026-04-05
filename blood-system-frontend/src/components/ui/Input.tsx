type Props = {
  placeholder?: string;
};

export default function Input({ placeholder }: Props) {
  return (
    <input
      placeholder={placeholder}
      className="w-full px-3 py-2 rounded-xl border bg-white dark:bg-gray-900 dark:border-gray-700 outline-none"
    />
  );
}