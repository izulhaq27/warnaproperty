import { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import Field, { inputClass } from '@/Components/Admin/Field';

function initialValues(fields, item) {
    const values = {};

    fields.forEach((field) => {
        if (item) {
            values[field.key] = field.type === 'checkbox' ? Boolean(item[field.key]) : item[field.key] ?? '';
        } else if (field.type === 'checkbox') {
            values[field.key] = true;
        } else if (field.type === 'select') {
            values[field.key] = field.options?.[0]?.value ?? '';
        } else {
            values[field.key] = '';
        }
    });

    return values;
}

function ItemForm({ config, item, onDone }) {
    const { data, setData, post, put, processing, errors, reset } = useForm(
        initialValues(config.fields, item)
    );

    const submit = (e) => {
        e.preventDefault();

        const options = {
            preserveScroll: true,
            onSuccess: () => {
                if (!item) reset();
                onDone();
            },
        };

        if (item) {
            put(route(`${config.routeBase}.update`, item.id), options);
        } else {
            post(route(`${config.routeBase}.store`), options);
        }
    };

    return (
        <form onSubmit={submit} className="space-y-4 rounded-lg border border-teal-100 bg-teal-50/40 p-4">
            <div className="grid gap-4 sm:grid-cols-2">
                {config.fields.map((field) => {
                    const wide = field.type === 'textarea' || field.type === 'checkbox';

                    return (
                        <div key={field.key} className={wide ? 'sm:col-span-2' : ''}>
                            {field.type === 'checkbox' ? (
                                <label className="flex items-center gap-2 text-sm text-gray-700">
                                    <input
                                        type="checkbox"
                                        checked={Boolean(data[field.key])}
                                        onChange={(e) => setData(field.key, e.target.checked)}
                                        className="rounded border-gray-300 text-teal-600 focus:ring-teal-600"
                                    />
                                    {field.label}
                                </label>
                            ) : (
                                <Field
                                    label={field.label}
                                    htmlFor={`${field.key}-${item?.id ?? 'new'}`}
                                    hint={field.hint}
                                    error={errors[field.key]}
                                >
                                    {field.type === 'textarea' && (
                                        <textarea
                                            id={`${field.key}-${item?.id ?? 'new'}`}
                                            rows={3}
                                            value={data[field.key]}
                                            onChange={(e) => setData(field.key, e.target.value)}
                                            className={inputClass}
                                        />
                                    )}
                                    {field.type === 'select' && (
                                        <select
                                            id={`${field.key}-${item?.id ?? 'new'}`}
                                            value={data[field.key]}
                                            onChange={(e) => setData(field.key, e.target.value)}
                                            className={inputClass}
                                        >
                                            {field.options.map((option) => (
                                                <option key={option.value} value={option.value}>
                                                    {option.label}
                                                </option>
                                            ))}
                                        </select>
                                    )}
                                    {field.type === 'text' && (
                                        <input
                                            id={`${field.key}-${item?.id ?? 'new'}`}
                                            type="text"
                                            value={data[field.key]}
                                            onChange={(e) => setData(field.key, e.target.value)}
                                            className={inputClass}
                                        />
                                    )}
                                </Field>
                            )}
                            {field.type === 'checkbox' && errors[field.key] && (
                                <p className="mt-1 text-sm text-red-600">{errors[field.key]}</p>
                            )}
                        </div>
                    );
                })}
            </div>

            <div className="flex justify-end gap-2">
                <button
                    type="button"
                    onClick={onDone}
                    className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                    Batal
                </button>
                <button
                    type="submit"
                    disabled={processing}
                    className="rounded-md bg-teal-600 px-5 py-2 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-50"
                >
                    {processing ? 'Menyimpan...' : item ? 'Simpan' : 'Tambah'}
                </button>
            </div>
        </form>
    );
}

function displayValue(field, item) {
    const value = item[field.key];

    if (field.type === 'checkbox') {
        return (
            <span
                className={`rounded px-2 py-0.5 text-xs font-medium ${
                    value ? 'bg-teal-50 text-teal-700' : 'bg-gray-100 text-gray-500'
                }`}
            >
                {value ? 'Tampil' : 'Disembunyikan'}
            </span>
        );
    }

    if (field.type === 'select') {
        return field.options.find((option) => option.value === value)?.label ?? value;
    }

    return <span className="line-clamp-2">{value}</span>;
}

export default function Index({ config, items, status }) {
    // null = tidak ada form terbuka, 'new' = form tambah, angka = id item yang diubah
    const [editing, setEditing] = useState(null);

    const move = (item, direction) => {
        router.post(route(`${config.routeBase}.move`, item.id), { direction }, { preserveScroll: true });
    };

    const remove = (item) => {
        router.delete(route(`${config.routeBase}.destroy`, item.id), {
            preserveScroll: true,
            onBefore: () => confirm('Hapus data ini? Tindakan ini tidak bisa dibatalkan.'),
        });
    };

    return (
        <AdminLayout header={config.title}>
            <Head title={config.title} />

            {status && (
                <div className="mb-4 rounded-md bg-teal-50 px-4 py-3 text-sm text-teal-800">{status}</div>
            )}

            <div className="rounded-lg bg-white shadow-sm">
                <div className="flex flex-col gap-3 border-b border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-gray-600">{config.description}</p>
                    {editing !== 'new' && (
                        <button
                            type="button"
                            onClick={() => setEditing('new')}
                            className="shrink-0 rounded-md bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
                        >
                            + Tambah
                        </button>
                    )}
                </div>

                {editing === 'new' && (
                    <div className="border-b border-gray-100 p-4">
                        <ItemForm config={config} item={null} onDone={() => setEditing(null)} />
                    </div>
                )}

                <ul className="divide-y divide-gray-100">
                    {items.length === 0 && (
                        <li className="px-4 py-10 text-center text-sm text-gray-500">Belum ada data.</li>
                    )}

                    {items.map((item, index) => (
                        <li key={item.id} className="p-4">
                            {editing === item.id ? (
                                <ItemForm
                                    key={item.id}
                                    config={config}
                                    item={item}
                                    onDone={() => setEditing(null)}
                                />
                            ) : (
                                <div className="flex items-start gap-4">
                                    <div className="flex flex-col gap-1">
                                        <button
                                            type="button"
                                            disabled={index === 0}
                                            onClick={() => move(item, 'up')}
                                            className="rounded border border-gray-200 px-2 text-xs text-gray-600 hover:bg-gray-50 disabled:opacity-30"
                                            aria-label="Naikkan"
                                        >
                                            &#9650;
                                        </button>
                                        <button
                                            type="button"
                                            disabled={index === items.length - 1}
                                            onClick={() => move(item, 'down')}
                                            className="rounded border border-gray-200 px-2 text-xs text-gray-600 hover:bg-gray-50 disabled:opacity-30"
                                            aria-label="Turunkan"
                                        >
                                            &#9660;
                                        </button>
                                    </div>

                                    <div className="grid flex-1 gap-x-6 gap-y-1 sm:grid-cols-2">
                                        {config.fields.map((field) => (
                                            <div key={field.key} className="text-sm">
                                                <span className="mr-2 text-xs uppercase tracking-wide text-gray-400">
                                                    {field.label}
                                                </span>
                                                <span className="text-gray-900">{displayValue(field, item)}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex shrink-0 gap-3 text-sm">
                                        <button
                                            type="button"
                                            onClick={() => setEditing(item.id)}
                                            className="font-medium text-teal-700 hover:underline"
                                        >
                                            Ubah
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => remove(item)}
                                            className="font-medium text-red-600 hover:underline"
                                        >
                                            Hapus
                                        </button>
                                    </div>
                                </div>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </AdminLayout>
    );
}
