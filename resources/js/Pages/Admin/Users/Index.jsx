import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import Pagination from '@/Components/Admin/Pagination';

const ROLE_STYLE = {
    admin: 'bg-indigo-50 text-indigo-700',
    editor: 'bg-gray-100 text-gray-700',
};

function formatDate(value) {
    return new Date(value).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function Index({ users, filters, status, error }) {
    const [q, setQ] = useState(filters.q ?? '');

    const search = (e) => {
        e.preventDefault();
        router.get(route('admin.users.index'), { q }, { preserveState: true, replace: true });
    };

    const remove = (user) => {
        router.delete(route('admin.users.destroy', user.id), {
            preserveScroll: true,
            onBefore: () => confirm(`Hapus pengguna "${user.name}"? Tindakan ini tidak bisa dibatalkan.`),
        });
    };

    return (
        <AdminLayout header="Pengguna">
            <Head title="Pengguna" />

            {status && (
                <div className="mb-4 rounded-md bg-teal-50 px-4 py-3 text-sm text-teal-800">{status}</div>
            )}
            {error && <div className="mb-4 rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

            <div className="rounded-lg bg-white shadow-sm">
                <div className="flex flex-col gap-3 border-b border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <form onSubmit={search} className="flex gap-2">
                        <input
                            type="search"
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                            placeholder="Cari nama atau email..."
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
                        href={route('admin.users.create')}
                        className="rounded-md bg-teal-600 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-teal-700"
                    >
                        + Tambah Pengguna
                    </Link>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-100 text-sm">
                        <thead className="bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
                            <tr>
                                <th className="px-4 py-3">Nama</th>
                                <th className="px-4 py-3">Email</th>
                                <th className="px-4 py-3">Role</th>
                                <th className="px-4 py-3">Dibuat</th>
                                <th className="px-4 py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {users.data.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="px-4 py-10 text-center text-gray-500">
                                        Tidak ada pengguna.
                                    </td>
                                </tr>
                            )}

                            {users.data.map((user) => (
                                <tr key={user.id}>
                                    <td className="px-4 py-3 font-medium text-gray-900">
                                        {user.name}
                                        {user.is_self && (
                                            <span className="ml-2 rounded bg-teal-50 px-1.5 py-0.5 text-xs font-medium text-teal-700">
                                                Anda
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-4 py-3 text-gray-700">{user.email}</td>
                                    <td className="px-4 py-3">
                                        <span
                                            className={`rounded px-2 py-0.5 text-xs font-medium capitalize ${
                                                ROLE_STYLE[user.role] || ROLE_STYLE.editor
                                            }`}
                                        >
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="whitespace-nowrap px-4 py-3 text-gray-500">
                                        {formatDate(user.created_at)}
                                    </td>
                                    <td className="whitespace-nowrap px-4 py-3 text-right">
                                        <Link
                                            href={route('admin.users.edit', user.id)}
                                            className="mr-3 font-medium text-teal-700 hover:underline"
                                        >
                                            Ubah
                                        </Link>
                                        {!user.is_self && (
                                            <button
                                                type="button"
                                                onClick={() => remove(user)}
                                                className="font-medium text-red-600 hover:underline"
                                            >
                                                Hapus
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <Pagination links={users.links} />
            </div>
        </AdminLayout>
    );
}
