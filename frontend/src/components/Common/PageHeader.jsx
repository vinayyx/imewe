/**
 * PageHeader
 *
 * Props:
 *  - title:       page heading
 *  - description: optional small text
 *  - action:      optional element on the right (button, icon etc.)
 *  - className:   extra tailwind classes
 */
export default function PageHeader({ title, description, action, className = "" }) {
  return (
    <header className={`flex items-start justify-between gap-4 ${className}`}>
      <div className="min-w-0">
        <h1 className="text-2xl font-extrabold tracking-tight md:text-4xl">
          {title}
        </h1>

        {description && (
          <p className="mt-1.5 text-sm text-gray-400 md:mt-2 md:text-base">
            {description}
          </p>
        )}
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </header>
  );
}