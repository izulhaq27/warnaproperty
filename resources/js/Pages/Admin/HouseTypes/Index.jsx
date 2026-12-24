import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import Pagination from '@/Components/Admin/Pagination';

const rupiah = (value) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);

const CATEGORY_STYLE = {
    subsidi: 'bg-teal-50 text-teal-700',
    komersial: 'bg-indigo-50 text-indigo-700',
};

export default function Index({ houseTypes, projects, filters, status }) {
    const [q, setQ] = useState(filters.q ?? '');
    const [projectId, setProjectId] = useState(filters.project_id ?? '');

    const applyFilter = (e) => {
        e.preventDefault();
        router.get(
            route('admin.house-types.index'),
            { q, project_id: projectId },
            { preserveState: true, replace: true }
        );
    };

    const remove = (type) => {
        router.delete(route('admin.house-types.destroy', type.id), {
            preserveScroll: true,
            onBefore: () => confirm(`Hapus tipe rumah "${type.name}"? Tindakan ini tidak bisa dibatalkan.`),
        });
    };

    return (
        <AdminLayout header="Tipe Rumah">
            <Head title="Tipe Rumah" />

            {status && (
                <div className="mb-4 rounded-md bg-teal-50 px-4 py-3 text-sm text-teal-800">{status}</div>
            )}

            <div className="rounded-lg bg-white shadow-sm">
                <div className="flex flex-col gap-3 border-b border-gray-100 p-4 lg:flex-row lg:items-center lg:justify-between">
                    <form onSubmit={applyFilter} className="flex flex-col gap-2 sm:flex-row">
                        <input
                            type="search"
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                            placeholder="Cari nama tipe..."
                            className="rounded-md border-gray-300 text-sm shadow-sm focus:border-teal-600 focus:ring-teal-600"
                        />
                        <select
                            value={projectId}
                            onChange={(e) => setProjectId(e.target.value)}
                            className="rounded-md border-gray-300 text-sm shadow-sm focus:border-teal-600 focus:ring-teal-600"
                        >
                            <option value="">Semua proyek</option>
                            {projects.map((project) => (
                                <option key={project.id} value={project.id}>
                                    {project.name}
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
                        href={route('admin.house-types.create')}
                        className="rounded-md bg-teal-600 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-teal-700"
                    >
                        + Tambah Tipe Rumah
                    </Link>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-100 text-sm">
                        <thead className="bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
                            <tr>
                                <th className="px-4 py-3">Tipe</th>
                                <th className="px-4 py-3">Proyek</th>
                                <th className="px-4 py-3">LB / LT</th>
                                <th className="px-4 py-3">KT / KM</th>
                                <th className="px-4 py-3">Harga</th>
                                <th className="px-4 py-3">Kategori</th>
                                <th className="px-4 py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {houseTypes.data.length === 0 && (
                                <tr>
                                    <td colSpan="7" className="px-4 py-10 text-center text-gray-500">
                                        Belum ada tipe rumah.
                                    </td>
                                </tr>
                            )}

                            {houseTypes.data.map((type) => (
                                <tr key={type.id}>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-3">
                                            {type.thumbnail_url ? (
                                                <img
                                                    src={type.thumbnail_url}
                                                    alt=""
                                                    className="h-12 w-16 rounded object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-12 w-16 items-center justify-center rounded bg-gray-100 text-xs text-gray-400">
                                                    No foto
                                                </div>
                                            )}
                                            <div>
                                                <div className="font-medium text-gray-900">{type.name}</div>
                                                {!type.is_published && (
                                                    <div className="text-xs text-amber-600">Draft</div>
                                                )}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-gray-700">{type.project ?? '-'}</td>
                                    <td className="whitespace-nowrap px-4 py-3 text-gray-700">
                                        {type.building_area} / {type.land_area} m&sup2;
                                    </td>
                                    <td className="px-4 py-3 text-gray-700">
                                        {type.bedrooms} / {type.bathrooms}
                                    </td>
                                    <td className="whitespace-nowrap px-4 py-3 font-medium text-gray-900">
                                        {rupiah(type.price)}
                                    </td>
                                    <td className="px-4 py-3">
                                        <span
                                            className={`rounded px-2 py-0.5 text-xs font-medium capitalize ${
                                                CATEGORY_STYLE[type.category] || ''
                                            }`}
                                        >
                                            {type.category}
                                        </span>
                                    </td>
                                    <td className="whitespace-nowrap px-4 py-3 text-right">
                                        <Link
                                            href={route('admin.house-types.edit', type.id)}
                                            className="mr-3 font-medium text-teal-700 hover:underline"
                                        >
                                            Ubah
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() => remove(type)}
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

                <Pagination links={houseTypes.links} />
            </div>
        </AdminLayout>
    );
}
