export default function EmptyState({ emoji = '🔍', title, subtitle, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center px-4">
      <span className="text-6xl mb-4">{emoji}</span>
      <h3 className="text-lg font-semibold text-gray-800 mb-1">{title}</h3>
      {subtitle && <p className="text-gray-500 text-sm mb-6 max-w-xs">{subtitle}</p>}
      {action}
    </div>
  );
}
