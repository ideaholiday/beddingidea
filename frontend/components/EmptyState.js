export default function EmptyState({ title = 'No data', description = 'Try changing filters or create a new record.', actionHref, actionText }) {
  return (
    <div className="border border-dashed rounded-lg p-10 text-center text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-900">
      <div className="text-lg font-semibold text-gray-900 dark:text-white mb-1">{title}</div>
      <div className="mb-4">{description}</div>
      {actionHref && (
        <a href={actionHref} className="inline-flex items-center px-4 py-2 rounded-md bg-brand-600 text-white hover:bg-brand-700">{actionText || 'Create'}</a>
      )}
    </div>
  );
}


