export default function ImageInput({ id, currentUrl, onChange, resetKey = 0 }) {
    return (
        <div className="mt-1">
            {currentUrl && (
                <img
                    src={currentUrl}
                    alt="Gambar saat ini"
                    className="mb-2 h-32 w-auto rounded-md border border-gray-200 object-cover"
                />
            )}
            <input
                key={`${id}-${resetKey}`}
                id={id}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={(e) => onChange(e.target.files[0] ?? null)}
                className="block w-full text-sm text-gray-600 file:mr-3 file:rounded-md file:border-0 file:bg-teal-50 file:px-3 file:py-2 file:text-sm file:font-medium file:text-teal-700 hover:file:bg-teal-100"
            />
        </div>
    );
}
