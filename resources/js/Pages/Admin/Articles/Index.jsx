import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import Pagination from '@/Components/Admin/Pagination';

const STATE_LABEL = { draft: 'Draft', scheduled: 'Terjadwal', published: 'Tayang' };
const STATE_STYLE = {
    draft: 'bg-gray-100 text-gray-600',
    scheduled: 'bg-amber-50 text-amber-700',
    published: 'bg-teal-50 text-teal-700',
};

function formatDate(value) {
    if (!value) return '-';
    return new Date(value).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function Index({ articles, categories, filters, status }) {
    const [q, setQ] = useState(filters.q ?? '');
    const [articleStatus, setArticleStatus] = useState(filters.status ?? '');
    const [categoryId, setCategoryId] = useState(filters.category_id ?? '');

    const applyFilter = (e) => {
        e.preventDefault();
        router.get(
            route('admin.articles.index'),
            { q, status: articleStatus, category_id: categoryId },
            { preserveState: true, replace: true }
        );
    };

    const remove = (article) => {
        router.delete(route('admin.articles.destroy', article.id), {
            preserveScroll: true,
            onBefore: () => confirm(`Hapus artikel "${article.title}"? Tindakan ini tidak bisa dibatalkan.`),
        });
    };

    const selectClass =
        'rounded-md border-gray-300 text-sm shadow-sm focus:border-teal-600 focus:ring-teal-600';

    return (
        <AdminLayout header="Artikel">
            <Head title="Artikel" />

            {status && (
                <div className="mb-4 rounded-md bg-teal-50 px-4 py-3 text-sm text-teal-800">{status}</div>
            )}

            <div className="rounded-lg bg-white shadow-sm">
                <div className="flex flex-col gap-3 border-b border-gray-100 p-4 xl:flex-row xl:items-center xl:justify-between">
                    <form onSubmit={applyFilter} className="flex flex-col gap-2 sm:flex-row">
                        <input
                            type="search"
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                            placeholder="Cari judul..."
                            className={selectClass}
                        />
                        <select
                            value={articleStatus}
                            onChange={(e) => setArticleStatus(e.target.value)}
                            className={selectClass}
                        >
                            <option value="">Semua status</option>
                            <option value="published">Tayang</option>
                            <option value="draft">Draft</option>
                        </select>
                        <select
                            value={categoryId}
                            onChange={(e) => setCategoryId(e.target.value)}
                            className={selectClass}
                        >
                            <option value="">Semua kategori</option>
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                        <button
                            type="submit"
                            className="rounded-md border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                        >
                            Terapkan
                        </button>
                    </form>

                    <Link
                        href={route('admin.articles.create')}
                        className="rounded-md bg-teal-600 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-teal-700"
                    >
                        + Tambah Artikel
                    </Link>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-100 text-sm">
                        <thead className="bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
                            <tr>
                                <th className="px-4 py-3">Artikel</th>
                                <th className="px-4 py-3">Kategori</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">Tanggal tayang</th>
                                <th className="px-4 py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {articles.data.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="px-4 py-10 text-center text-gray-500">
                                        Belum ada artikel.
                                    </td>
                                </tr>
                            )}

                            {articles.data.map((article) => (
                                <tr key={article.id}>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-3">
                                            {article.thumbnail_url ? (
                                                <img
                                                    src={article.thumbnail_url}
                                                    alt=""
                                                    className="h-12 w-16 rounded object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-12 w-16 items-center justify-center rounded bg-gray-100 text-xs text-gray-400">
                                                    No foto
                                                </div>
                                            )}
                                            <div className="max-w-xs font-medium text-gray-900">{article.title}</div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-gray-700">{article.category ?? '-'}</td>
                                    <td className="px-4 py-3">
                                        <span
                                            className={`rounded px-2 py-0.5 text-xs font-medium ${
                                                STATE_STYLE[article.state]
                                            }`}
                                        >
                                            {STATE_LABEL[article.state]}
                                        </span>
                                    </td>
                                    <td className="whitespace-nowrap px-4 py-3 text-gray-600">
                                        {formatDate(article.published_at)}
                                    </td>
                                    <td className="whitespace-nowrap px-4 py-3 text-right">
                                        <Link
                                            href={route('admin.articles.edit', article.id)}
                                            className="mr-3 font-medium text-teal-700 hover:underline"
                                        >
                                            Ubah
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() => remove(article)}
                                            className="font-medium text-red-600 hover:underline"
                                        >
                                            Hapus
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <Pagination links={articles.links} />
            </div>
        </AdminLayout>
    );
}
