import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import Pagination from '@/Components/Admin/Pagination';
import Icon from '@/Components/Site/Icon';
import { formatDate } from '@/Components/Site/format';

const STATUSES = [
    { value: '', label: 'Semua' },
    { value: 'baru', label: 'Baru' },
    { value: 'dibaca', label: 'Dibaca' },
    { value: 'ditindaklanjuti', label: 'Ditindaklanjuti' },
];

const STATUS_STYLE = {
    baru: 'bg-red-50 text-red-700',
    dibaca: 'bg-gray-100 text-gray-700',
    ditindaklanjuti: 'bg-teal-50 text-teal-700',
};

export default function Index({ messages, counts, filters }) {
    function filterBy(status) {
        router.get(route('admin.messages.index'), status ? { status } : {}, {
            preserveState: true,
            preserveScroll: true,
        });
    }

    return (
        <AdminLayout header="Pesan Masuk">
            <Head title="Pesan Masuk" />

            <div className="mb-5 flex flex-wrap gap-2">
                {STATUSES.map((status) => (
                    <button
                        key={status.value}
                        type="button"
                        onClick={() => filterBy(status.value)}
                        className={`rounded-md border px-3 py-2 text-sm font-medium ${
                            (filters.status || '') === status.value
                                ? 'border-teal-600 bg-teal-600 text-white'
                                : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                        }`}
                    >
                        {status.label} ({counts[status.value || 'semua']})
                    </button>
                ))}
            </div>

            <div className="overflow-hidden rounded-lg bg-white shadow-sm">
                {messages.data.length === 0 ? (
                    <div className="px-5 py-12 text-center text-sm text-gray-500">Belum ada pesan masuk.</div>
                ) : (
                    <div className="divide-y divide-gray-100">
                        {messages.data.map((message) => (
                            <Link
                                key={message.id}
                                href={route('admin.messages.show', message.id)}
                                className="flex items-center justify-between gap-4 px-5 py-4 transition hover:bg-gray-50"
                            >
                                <div className="flex min-w-0 items-center gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700">
                                        <Icon name="messages-square" className="h-5 w-5" />
                                    </span>
                                    <div className="min-w-0">
                                        <div className="truncate text-sm font-semibold text-gray-900">{message.name}</div>
                                        <div className="truncate text-xs text-gray-500">
                                            {message.subject || 'Tanpa subjek'} &middot; {message.phone}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex shrink-0 items-center gap-3">
                                    <span className="hidden text-xs text-gray-400 sm:inline">
                                        {formatDate(message.created_at)}
                                    </span>
                                    <span
                                        className={`rounded px-2 py-1 text-xs font-medium ${
                                            STATUS_STYLE[message.status] || STATUS_STYLE.dibaca
                                        }`}
                                    >
                                        {message.status}
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
                <Pagination links={messages.links} />
            </div>
        </AdminLayout>
    );
}
