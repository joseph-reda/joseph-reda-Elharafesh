// src/components/States.jsx
export function Loading({ label = "بنجيب الكتب" }) {
    return (
        <div role="status" className="grid place-items-center py-24 text-muted">
            <span className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-nile" aria-hidden />
            <span className="mt-3 text-sm">{label}</span>
        </div>
    );
}

export function ErrorState({ onRetry }) {
    return (
        <div role="alert" className="py-24 text-center">
            <p className="font-medium">الكتب ما اتحملتش. اتأكد من الإنترنت وجرّب تاني.</p>
            {onRetry && (
                <button type="button" onClick={onRetry} className="btn-quiet mt-4">
                    جرّب تاني
                </button>
            )}
        </div>
    );
}
