import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

function formatDate(value) {
    return new Date(value).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function Index({ pages, status }) {
    const remove = (page) => {
        router.delete(route('admin.pages.destroy', page.id), {
            preserveScroll: true,
            onBefore: () => confirm(`Hapus halaman "${page.title}"? Tindakan ini tidak bisa dibatalkan.`),
        });
    };

    return (
        <AdminLayout header="Halaman Statis">
            <Head title="Halaman Statis" />

            {status && (
                <div className="mb-4 rounded-md bg-teal-50 px-4 py-3 text-sm text-teal-800">{status}</div>
            )}

            <div className="rounded-lg bg-white shadow-sm">
                <div className="flex flex-col gap-3 border-b border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-gray-600">
                        Halaman teks biasa seperti Syarat &amp; Ketentuan dan Kebijakan Privasi (link di footer).
                    </p>
                    <Link
                        href={route('admin.pages.create')}
                        className="shrink-0 rounded-md bg-teal-600 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-teal-700"
                    >
                        + Tambah Halaman
                    </Link>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-100 text-sm">
                        <thead className="bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
                            <tr>
                                <th className="px-4 py-3">Judul</th>
                                <th className="px-4 py-3">Slug</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">Diubah</th>
                                <th className="px-4 py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {pages.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="px-4 py-10 text-center text-gray-500">
                                        Belum ada halaman.
                                    </td>
                                </tr>
                            )}

                            {pages.map((page) => (
                                <tr key={page.id}>
                                    <td className="px-4 py-3 font-medium text-gray-900">{page.title}</td>
                                    <td className="px-4 py-3 text-gray-500">{page.slug}</td>
                                    <td className="px-4 py-3">
                                        <span
                                            className={`rounded px-2 py-0.5 text-xs font-medium ${
                                                page.is_published
                                                    ? 'bg-teal-50 text-teal-700'
                                                    : 'bg-gray-100 text-gray-600'
                                            }`}
                                        >
                                            {page.is_published ? 'Tayang' : 'Draft'}
                                        </span>
                                    </td>
                                    <td className="whitespace-nowrap px-4 py-3 text-gray-500">
                                        {formatDate(page.updated_at)}
                                    </td>
                                    <td className="whitespace-nowrap px-4 py-3 text-right">
                                        <Link
                                            href={route('admin.pages.edit', page.id)}
                                            className="mr-3 font-medium text-teal-700 hover:underline"
                                        >
                                            Ubah
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() => remove(page)}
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
            </div>
        </AdminLayout>
    );
}
