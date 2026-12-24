import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import Field, { inputClass } from '@/Components/Admin/Field';

function PageForm({ page }) {
    const isEdit = Boolean(page);

    const { data, setData, post, put, processing, errors } = useForm({
        title: page?.title ?? '',
        slug: page?.slug ?? '',
        content: page?.content ?? '',
        is_published: page ? (page.is_published ? 1 : 0) : 1,
    });

    const submit = (e) => {
        e.preventDefault();

        if (isEdit) {
            put(route('admin.pages.update', page.id), { preserveScroll: true });
        } else {
            post(route('admin.pages.store'), { preserveScroll: true });
        }
    };

    return (
        <form onSubmit={submit} className="rounded-lg bg-white shadow-sm">
            <div className="grid gap-5 p-5 sm:grid-cols-2">
                <Field label="Judul halaman" htmlFor="title" error={errors.title}>
                    <input
                        id="title"
                        type="text"
                        value={data.title}
                        onChange={(e) => setData('title', e.target.value)}
                        className={inputClass}
                    />
                </Field>

                <Field
                    label="Slug (URL)"
                    htmlFor="slug"
                    hint="Kosongkan agar dibuat otomatis dari judul."
                    error={errors.slug}
                >
                    <input
                        id="slug"
                        type="text"
                        value={data.slug}
                        onChange={(e) => setData('slug', e.target.value)}
                        className={inputClass}
                    />
                </Field>

                <div className="sm:col-span-2">
                    <Field
                        label="Isi halaman"
                        htmlFor="content"
                        hint="Pisahkan paragraf dengan satu baris kosong."
                        error={errors.content}
                    >
                        <textarea
                            id="content"
                            rows={18}
                            value={data.content}
                            onChange={(e) => setData('content', e.target.value)}
                            className={inputClass}
                        />
                    </Field>
                </div>

                <div className="sm:col-span-2">
                    <label className="flex items-center gap-2 text-sm text-gray-700">
                        <input
                            type="checkbox"
                            checked={data.is_published === 1}
                            onChange={(e) => setData('is_published', e.target.checked ? 1 : 0)}
                            className="rounded border-gray-300 text-teal-600 focus:ring-teal-600"
                        />
                        Tayangkan di website
                    </label>
                </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-gray-100 px-5 py-4">
                <Link
                    href={route('admin.pages.index')}
                    className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                    Kembali
                </Link>
                <button
                    type="submit"
                    disabled={processing}
                    className="rounded-md bg-teal-600 px-5 py-2 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-50"
                >
                    {processing ? 'Menyimpan...' : isEdit ? 'Simpan Perubahan' : 'Buat Halaman'}
                </button>
            </div>
        </form>
    );
}

export default function Form({ page, status }) {
    return (
        <AdminLayout header={page ? 'Ubah Halaman' : 'Tambah Halaman'}>
            <Head title={page ? 'Ubah Halaman' : 'Tambah Halaman'} />

            {status && (
                <div className="mb-4 rounded-md bg-teal-50 px-4 py-3 text-sm text-teal-800">{status}</div>
            )}

            <PageForm key={page?.id ?? 'new'} page={page} />
        </AdminLayout>
    );
}
