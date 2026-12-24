import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import Pagination from '@/Components/Admin/Pagination';

const STATUS_LABEL = { aktif: 'Aktif', coming_soon: 'Segera hadir', sold_out: 'Sold out' };
const STATUS_STYLE = {
    aktif: 'bg-teal-50 text-teal-700',
    coming_soon: 'bg-amber-50 text-amber-700',
    sold_out: 'bg-gray-100 text-gray-600',
};

export default function Index({ projects, filters, status }) {
    const [q, setQ] = useState(filters.q ?? '');

    const search = (e) => {
        e.preventDefault();
        router.get(route('admin.projects.index'), { q }, { preserveState: true, replace: true });
    };

    const remove = (project) => {
        router.delete(route('admin.projects.destroy', project.id), {
            preserveScroll: true,
            onBefore: () =>
                confirm(
                    `Hapus proyek "${project.name}"? Semua tipe rumah dan foto di dalamnya ikut terhapus. Tindakan ini tidak bisa dibatalkan.`
                ),
        });
    };

    return (
        <AdminLayout header="Proyek">
            <Head title="Proyek" />

            {status && (
                <div className="mb-4 rounded-md bg-teal-50 px-4 py-3 text-sm text-teal-800">{status}</div>
            )}

            <div className="rounded-lg bg-white shadow-sm">
                <div className="flex flex-col gap-3 border-b border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <form onSubmit={search} className="flex gap-2">
                        <input
                            type="search"
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                            placeholder="Cari nama proyek..."
                            className="w-full rounded-md border-gray-300 text-sm shadow-sm focus:border-teal-600 focus:ring-teal-600 sm:w-64"
                        />
                        <button
                            type="submit"
                            className="rounded-md border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                        >
                            Cari
                        </button>
                    </form>

                    <Link
                        href={route('admin.projects.create')}
                        className="rounded-md bg-teal-600 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-teal-700"
                    >
                        + Tambah Proyek
                    </Link>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-100 text-sm">
                        <thead className="bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
                            <tr>
                                <th className="px-4 py-3">Proyek</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">Tipe</th>
                                <th className="px-4 py-3">Tampil</th>
                                <th className="px-4 py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {projects.data.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="px-4 py-10 text-center text-gray-500">
                                        Belum ada proyek.
                                    </td>
                                </tr>
                            )}

                            {projects.data.map((project) => (
                                <tr key={project.id}>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-3">
                                            {project.thumbnail_url ? (
                                                <img
                                                    src={project.thumbnail_url}
                                                    alt=""
                                                    className="h-12 w-16 rounded object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-12 w-16 items-center justify-center rounded bg-gray-100 text-xs text-gray-400">
                                                    No foto
                                                </div>
                                            )}
                                            <div>
                                                <div className="font-medium text-gray-900">{project.name}</div>
                                                <div className="text-xs text-gray-500">{project.location}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <span
                                            className={`rounded px-2 py-0.5 text-xs font-medium ${
                                                STATUS_STYLE[project.status] || STATUS_STYLE.aktif
                                            }`}
                                        >
                                            {STATUS_LABEL[project.status] || project.status}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-gray-700">{project.house_types_count}</td>
                                    <td className="px-4 py-3 text-xs text-gray-600">
                                        <div>{project.is_published ? 'Tayang' : 'Draft'}</div>
                                        {project.is_featured && <div className="text-teal-700">Unggulan</div>}
                                    </td>
                                    <td className="whitespace-nowrap px-4 py-3 text-right">
                                        <Link
                                            href={route('admin.projects.edit', project.id)}
                                            className="mr-3 font-medium text-teal-700 hover:underline"
                                        >
                                            Ubah
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() => remove(project)}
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

                <Pagination links={projects.links} />
            </div>
        </AdminLayout>
    );
}
