import { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import Field, { inputClass } from '@/Components/Admin/Field';

function CategoryRow({ category }) {
    const [editing, setEditing] = useState(false);
    const [values, setValues] = useState({ name: category.name, slug: category.slug });
    const [errors, setErrors] = useState({});
    const [saving, setSaving] = useState(false);

    const save = (e) => {
        e.preventDefault();
        setSaving(true);

        router.put(route('admin.article-categories.update', category.id), values, {
            preserveScroll: true,
            onError: (errs) => setErrors(errs),
            onSuccess: () => {
                setErrors({});
                setEditing(false);
            },
            onFinish: () => setSaving(false),
        });
    };

    const remove = () => {
        router.delete(route('admin.article-categories.destroy', category.id), {
            preserveScroll: true,
            onBefore: () => confirm(`Hapus kategori "${category.name}"?`),
        });
    };

    if (editing) {
        return (
            <tr>
                <td colSpan="4" className="bg-gray-50 px-4 py-3">
                    <form onSubmit={save} className="flex flex-col gap-3 sm:flex-row sm:items-start">
                        <div className="flex-1">
                            <input
                                type="text"
                                value={values.name}
                                onChange={(e) => setValues({ ...values, name: e.target.value })}
                                className={inputClass.replace('mt-1 ', '')}
                                placeholder="Nama kategori"
                            />
                            {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                        </div>
                        <div className="flex-1">
                            <input
                                type="text"
                                value={values.slug}
                                onChange={(e) => setValues({ ...values, slug: e.target.value })}
                                className={inputClass.replace('mt-1 ', '')}
                                placeholder="slug"
                            />
                            {errors.slug && <p className="mt-1 text-sm text-red-600">{errors.slug}</p>}
                        </div>
                        <div className="flex gap-2">
                            <button
                                type="submit"
                                disabled={saving}
                                className="rounded-md bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-50"
                            >
                                Simpan
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setEditing(false);
                                    setErrors({});
                                    setValues({ name: category.name, slug: category.slug });
                                }}
                                className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-white"
                            >
                                Batal
                            </button>
                        </div>
                    </form>
                </td>
            </tr>
        );
    }

    return (
        <tr>
            <td className="px-4 py-3 font-medium text-gray-900">{category.name}</td>
            <td className="px-4 py-3 text-gray-500">{category.slug}</td>
            <td className="px-4 py-3 text-gray-700">{category.articles_count}</td>
            <td className="whitespace-nowrap px-4 py-3 text-right">
                <button
                    type="button"
                    onClick={() => setEditing(true)}
                    className="mr-3 font-medium text-teal-700 hover:underline"
                >
                    Ubah
                </button>
                <button type="button" onClick={remove} className="font-medium text-red-600 hover:underline">
                    Hapus
                </button>
            </td>
        </tr>
    );
}

export default function Index({ categories, status, error }) {
    const { data, setData, post, processing, errors, reset } = useForm({ name: '', slug: '' });

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.article-categories.store'), {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    return (
        <AdminLayout header="Kategori Artikel">
            <Head title="Kategori Artikel" />

            {status && (
                <div className="mb-4 rounded-md bg-teal-50 px-4 py-3 text-sm text-teal-800">{status}</div>
            )}
            {error && <div className="mb-4 rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

            <form onSubmit={submit} className="mb-6 rounded-lg bg-white p-5 shadow-sm">
                <h3 className="mb-4 font-semibold text-gray-900">Tambah Kategori</h3>
                <div className="grid gap-4 sm:grid-cols-3 sm:items-end">
                    <Field label="Nama" htmlFor="name" error={errors.name}>
                        <input
                            id="name"
                            type="text"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            className={inputClass}
                        />
                    </Field>
                    <Field label="Slug (opsional)" htmlFor="slug" error={errors.slug}>
                        <input
                            id="slug"
                            type="text"
                            value={data.slug}
                            onChange={(e) => setData('slug', e.target.value)}
                            className={inputClass}
                        />
                    </Field>
                    <div>
                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-md bg-teal-600 px-5 py-2 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-50"
                        >
                            + Tambah
                        </button>
                    </div>
                </div>
            </form>

            <div className="overflow-x-auto rounded-lg bg-white shadow-sm">
                <table className="min-w-full divide-y divide-gray-100 text-sm">
                    <thead className="bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
                        <tr>
                            <th className="px-4 py-3">Nama</th>
                            <th className="px-4 py-3">Slug</th>
                            <th className="px-4 py-3">Artikel</th>
                            <th className="px-4 py-3 text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {categories.length === 0 && (
                            <tr>
                                <td colSpan="4" className="px-4 py-10 text-center text-gray-500">
                                    Belum ada kategori.
                                </td>
                            </tr>
                        )}
                        {categories.map((category) => (
                            <CategoryRow key={category.id} category={category} />
                        ))}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
}
