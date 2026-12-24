import { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import Field, { inputClass } from '@/Components/Admin/Field';
import ImageInput from '@/Components/Admin/ImageInput';

function ArticleForm({ article, categories }) {
    const isEdit = Boolean(article);
    const [fileKey, setFileKey] = useState(0);

    const { data, setData, post, processing, errors } = useForm({
        ...(isEdit ? { _method: 'put' } : {}),
        article_category_id: article?.article_category_id ?? '',
        title: article?.title ?? '',
        slug: article?.slug ?? '',
        excerpt: article?.excerpt ?? '',
        content: article?.content ?? '',
        status: article?.status ?? 'draft',
        published_at: article?.published_at ?? '',
        meta_title: article?.meta_title ?? '',
        meta_description: article?.meta_description ?? '',
        thumbnail: null,
    });

    const submit = (e) => {
        e.preventDefault();

        post(isEdit ? route('admin.articles.update', article.id) : route('admin.articles.store'), {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                setData((prev) => ({ ...prev, thumbnail: null }));
                setFileKey((n) => n + 1);
            },
        });
    };

    return (
        <form onSubmit={submit} className="rounded-lg bg-white shadow-sm">
            <div className="grid gap-5 p-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                    <Field label="Judul" htmlFor="title" error={errors.title}>
                        <input
                            id="title"
                            type="text"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            className={inputClass}
                        />
                    </Field>
                </div>

                <Field label="Kategori" htmlFor="article_category_id" error={errors.article_category_id}>
                    <select
                        id="article_category_id"
                        value={data.article_category_id}
                        onChange={(e) => setData('article_category_id', e.target.value)}
                        className={inputClass}
                    >
                        <option value="">-- Pilih kategori --</option>
                        {categories.map((category) => (
                            <option key={category.id} value={category.id}>
                                {category.name}
                            </option>
                        ))}
                    </select>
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
                        label="Ringkasan"
                        htmlFor="excerpt"
                        hint="Tampil di kartu artikel (maksimal 500 karakter)."
                        error={errors.excerpt}
                    >
                        <textarea
                            id="excerpt"
                            rows={3}
                            value={data.excerpt}
                            onChange={(e) => setData('excerpt', e.target.value)}
                            className={inputClass}
                        />
                    </Field>
                </div>

                <div className="sm:col-span-2">
                    <Field
                        label="Isi artikel"
                        htmlFor="content"
                        hint="Pisahkan paragraf dengan satu baris kosong."
                        error={errors.content}
                    >
                        <textarea
                            id="content"
                            rows={16}
                            value={data.content}
                            onChange={(e) => setData('content', e.target.value)}
                            className={inputClass}
                        />
                    </Field>
                </div>

                <Field label="Status" htmlFor="status" error={errors.status}>
                    <select
                        id="status"
                        value={data.status}
                        onChange={(e) => setData('status', e.target.value)}
                        className={inputClass}
                    >
                        <option value="draft">Draft (belum tayang)</option>
                        <option value="published">Tayang</option>
                    </select>
                </Field>

                <Field
                    label="Tanggal & jam tayang"
                    htmlFor="published_at"
                    hint="Kosongkan untuk tayang sekarang. Isi waktu di masa depan untuk menjadwalkan."
                    error={errors.published_at}
                >
                    <input
                        id="published_at"
                        type="datetime-local"
                        value={data.published_at}
                        onChange={(e) => setData('published_at', e.target.value)}
                        className={inputClass}
                    />
                </Field>

                <div className="sm:col-span-2">
                    <Field
                        label="Foto utama"
                        htmlFor="thumbnail"
                        hint="JPG/PNG/WEBP, maksimal 2 MB. Mengunggah foto baru akan mengganti foto lama."
                        error={errors.thumbnail}
                    >
                        <ImageInput
                            id="thumbnail"
                            currentUrl={article?.thumbnail_url}
                            resetKey={fileKey}
                            onChange={(file) => setData('thumbnail', file)}
                        />
                    </Field>
                </div>

                <div className="sm:col-span-2">
                    <div className="rounded-md border border-gray-200 bg-gray-50 p-4">
                        <div className="mb-3 text-sm font-semibold text-gray-800">SEO (opsional)</div>
                        <div className="space-y-4">
                            <Field label="Judul SEO" htmlFor="meta_title" error={errors.meta_title}>
                                <input
                                    id="meta_title"
                                    type="text"
                                    value={data.meta_title}
                                    onChange={(e) => setData('meta_title', e.target.value)}
                                    className={inputClass}
                                />
                            </Field>
                            <Field
                                label="Deskripsi SEO"
                                htmlFor="meta_description"
                                hint="Tampil di hasil pencarian Google (maksimal 300 karakter)."
                                error={errors.meta_description}
                            >
                                <textarea
                                    id="meta_description"
                                    rows={3}
                                    value={data.meta_description}
                                    onChange={(e) => setData('meta_description', e.target.value)}
                                    className={inputClass}
                                />
                            </Field>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-gray-100 px-5 py-4">
                <Link
                    href={route('admin.articles.index')}
                    className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                    Kembali
                </Link>
                <button
                    type="submit"
                    disabled={processing}
                    className="rounded-md bg-teal-600 px-5 py-2 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-50"
                >
                    {processing ? 'Menyimpan...' : isEdit ? 'Simpan Perubahan' : 'Buat Artikel'}
                </button>
            </div>
        </form>
    );
}

export default function Form({ article, categories, status }) {
    return (
        <AdminLayout header={article ? 'Ubah Artikel' : 'Tambah Artikel'}>
            <Head title={article ? 'Ubah Artikel' : 'Tambah Artikel'} />

            {status && (
                <div className="mb-4 rounded-md bg-teal-50 px-4 py-3 text-sm text-teal-800">{status}</div>
            )}

            <ArticleForm key={article?.id ?? 'new'} article={article} categories={categories} />
        </AdminLayout>
    );
}
