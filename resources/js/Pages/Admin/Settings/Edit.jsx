import { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

const inputClass =
    'mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-600 focus:ring-teal-600 sm:text-sm';

export default function Edit({ groups, status }) {
    const initial = {};
    const imageKeys = [];

    groups.forEach((group) =>
        group.fields.forEach((field) => {
            if (field.type === 'image') {
                initial[field.key] = null;
                imageKeys.push(field.key);
            } else {
                initial[field.key] = field.value ?? '';
            }
        })
    );

    const { data, setData, post, processing, errors } = useForm(initial);
    const [active, setActive] = useState(groups[0].key);
    const [fileKey, setFileKey] = useState(0);

    const errorCount = (group) => group.fields.filter((f) => errors[f.key]).length;

    const submit = (e) => {
        e.preventDefault();

        post(route('admin.settings.update'), {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                // Kosongkan pilihan file setelah tersimpan
                setData((prev) => {
                    const next = { ...prev };
                    imageKeys.forEach((key) => (next[key] = null));
                    return next;
                });
                setFileKey((n) => n + 1);
            },
        });
    };

    const activeGroup = groups.find((g) => g.key === active);

    return (
        <AdminLayout header="Pengaturan Situs">
            <Head title="Pengaturan Situs" />

            {status && (
                <div className="mb-4 rounded-md bg-teal-50 px-4 py-3 text-sm text-teal-800">{status}</div>
            )}

            <form onSubmit={submit} className="rounded-lg bg-white shadow-sm">
                <div className="flex gap-1 overflow-x-auto border-b border-gray-200 px-3 pt-3">
                    {groups.map((group) => (
                        <button
                            key={group.key}
                            type="button"
                            onClick={() => setActive(group.key)}
                            className={`whitespace-nowrap rounded-t-md px-4 py-2 text-sm font-medium ${
                                active === group.key
                                    ? 'border-b-2 border-teal-600 text-teal-700'
                                    : 'text-gray-500 hover:text-gray-800'
                            }`}
                        >
                            {group.label}
                            {errorCount(group) > 0 && (
                                <span className="ml-2 rounded-full bg-red-100 px-1.5 text-xs text-red-700">
                                    {errorCount(group)}
                                </span>
                            )}
                        </button>
                    ))}
                </div>

                <div className="space-y-5 p-5">
                    {activeGroup.fields.map((field) => (
                        <div key={field.key}>
                            <label htmlFor={field.key} className="block text-sm font-medium text-gray-700">
                                {field.label}
                            </label>

                            {field.type === 'textarea' && (
                                <textarea
                                    id={field.key}
                                    rows={4}
                                    value={data[field.key]}
                                    onChange={(e) => setData(field.key, e.target.value)}
                                    className={inputClass}
                                />
                            )}

                            {field.type === 'image' && (
                                <div className="mt-1">
                                    {field.image_url && (
                                        <img
                                            src={field.image_url}
                                            alt={field.label}
                                            className="mb-2 h-32 w-auto rounded-md border border-gray-200 object-cover"
                                        />
                                    )}
                                    <input
                                        key={`${field.key}-${fileKey}`}
                                        id={field.key}
                                        type="file"
                                        accept="image/png,image/jpeg,image/webp"
                                        onChange={(e) => setData(field.key, e.target.files[0] ?? null)}
                                        className="block w-full text-sm text-gray-600 file:mr-3 file:rounded-md file:border-0 file:bg-teal-50 file:px-3 file:py-2 file:text-sm file:font-medium file:text-teal-700 hover:file:bg-teal-100"
                                    />
                                </div>
                            )}

                            {['text', 'email', 'url'].includes(field.type) && (
                                <input
                                    id={field.key}
                                    type={field.type}
                                    value={data[field.key]}
                                    onChange={(e) => setData(field.key, e.target.value)}
                                    className={inputClass}
                                />
                            )}

                            {field.hint && <p className="mt-1 text-xs text-gray-500">{field.hint}</p>}
                            {errors[field.key] && (
                                <p className="mt-1 text-sm text-red-600">{errors[field.key]}</p>
                            )}
                        </div>
                    ))}
                </div>

                <div className="flex items-center justify-end border-t border-gray-100 px-5 py-4">
                    <button
                        type="submit"
                        disabled={processing}
                        className="rounded-md bg-teal-600 px-5 py-2 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-50"
                    >
                        {processing ? 'Menyimpan...' : 'Simpan Pengaturan'}
                    </button>
                </div>
            </form>
        </AdminLayout>
    );
}
