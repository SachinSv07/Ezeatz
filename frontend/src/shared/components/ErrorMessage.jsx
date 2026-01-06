/**
 * Error message component
 */
const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] px-4">
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md text-center">
        <svg
          className="mx-auto h-12 w-12 text-red-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <h3 className="mt-4 text-lg font-semibold text-gray-900">Error</h3>
        <p className="mt-2 text-gray-600">{message}</p>
        {onRetry && (
          <button onClick={onRetry} className="btn-primary mt-4">
            Try Again
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorMessage;
