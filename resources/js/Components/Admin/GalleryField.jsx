import { useState } from 'react';
import { router } from '@inertiajs/react';

export default function GalleryField({ existing = [], onChange, resetKey = 0, error }) {
    const [replacingImageId, setReplacingImageId] = useState(null);
    const [replaceError, setReplaceError] = useState('');

    const removeImage = (id) => {
        router.delete(route('admin.gallery.destroy', id), {
            preserveScroll: true,
            onBefore: () => confirm('Hapus foto ini dari galeri?'),
        });
    };

    const replaceImage = (id, file) => {
        if (!file) return;

        setReplacingImageId(id);
        setReplaceError('');
        router.post(
            route('admin.gallery.update', id),
            { _method: 'put', image: file },
            {
                forceFormData: true,
                preserveScroll: true,
                onError: (errors) => setReplaceError(errors.image || 'Foto gagal diganti.'),
                onFinish: () => setReplacingImageId(null),
            }
        );
    };

    return (
        <div className="mt-1">
            {existing.length > 0 && (
                <div className="mb-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {existing.map((image) => (
                        <div key={image.id} className="relative">
                            <img
                                src={image.url}
                                alt="Foto galeri"
                                className="h-24 w-full rounded-md border border-gray-200 object-cover"
                            />
                            <div className="absolute inset-x-1 bottom-1 flex justify-between gap-1">
                                <label className="cursor-pointer rounded bg-white/95 px-2 py-1 text-xs font-medium text-teal-700 shadow hover:bg-white">
                                    {replacingImageId === image.id ? 'Mengganti...' : 'Ganti'}
                                    <input
                                        type="file"
                                        accept="image/png,image/jpeg,image/webp"
                                        disabled={replacingImageId === image.id}
                                        onChange={(event) => {
                                            replaceImage(image.id, event.target.files?.[0]);
                                            event.target.value = '';
                                        }}
                                        className="sr-only"
                                    />
                                </label>
                                <button
                                    type="button"
                                    onClick={() => removeImage(image.id)}
                                    className="rounded bg-red-600 px-2 py-1 text-xs font-medium text-white shadow hover:bg-red-700"
                                >
                                    Hapus
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <input
                key={`gallery-${resetKey}`}
                type="file"
                multiple
                accept="image/png,image/jpeg,image/webp"
                onChange={(e) => onChange(Array.from(e.target.files))}
                className="block w-full text-sm text-gray-600 file:mr-3 file:rounded-md file:border-0 file:bg-teal-50 file:px-3 file:py-2 file:text-sm file:font-medium file:text-teal-700 hover:file:bg-teal-100"
            />
            <p className="mt-1 text-xs text-gray-500">
                Pilih beberapa foto sekaligus (maksimal 10 foto per simpan, masing-masing 10 MB). Foto yang sudah ada bisa diganti atau dihapus.
            </p>
            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
            {replaceError && <p className="mt-1 text-sm text-red-600">{replaceError}</p>}
        </div>
    );
}
