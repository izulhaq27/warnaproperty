import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

const STATUS_LABEL = { baru: 'Baru', dibaca: 'Dibaca', ditindaklanjuti: 'Ditindaklanjuti' };
const STATUS_STYLE = {
    baru: 'bg-red-50 text-red-700',
    dibaca: 'bg-gray-100 text-gray-700',
    ditindaklanjuti: 'bg-teal-50 text-teal-700',
};

function formatDate(value) {
    return new Date(value).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
}

export default function Dashboard({ stats, latestMessages }) {
    const cards = [
        { label: 'Proyek', value: stats.projects, href: route('admin.projects.index') },
        { label: 'Tipe Rumah', value: stats.house_types, href: route('admin.house-types.index') },
        { label: 'Artikel', value: stats.articles, href: route('admin.articles.index') },
        {
            label: 'Pesan Baru',
            value: stats.new_messages,
            href: route('admin.messages.index', { status: 'baru' }),
        },
    ];

    return (
        <AdminLayout header="Dashboard">
            <Head title="Dashboard" />

            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {cards.map((card) => (
                    <Link
                        key={card.label}
                        href={card.href}
                        className="rounded-lg bg-white p-5 shadow-sm transition hover:shadow-md"
                    >
                        <div className="text-sm text-gray-500">{card.label}</div>
                        <div className="mt-1 text-3xl font-bold text-gray-900">{card.value}</div>
                    </Link>
                ))}
            </div>

            <div className="mt-6 rounded-lg bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
                    <span className="font-semibold text-gray-900">Pesan Terbaru</span>
                    <Link
                        href={route('admin.messages.index')}
                        className="text-sm font-medium text-teal-700 hover:underline"
                    >
                        Lihat semua
                    </Link>
                </div>

                {latestMessages.length === 0 ? (
                    <div className="px-5 py-8 text-center text-sm text-gray-500">Belum ada pesan masuk.</div>
                ) : (
                    <ul className="divide-y divide-gray-100">
                        {latestMessages.map((m) => (
                            <li key={m.id}>
                                <Link
                                    href={route('admin.messages.show', m.id)}
                                    className="flex items-center justify-between gap-4 px-5 py-3 hover:bg-gray-50"
                                >
                                    <div className="min-w-0">
                                        <div className="truncate text-sm font-medium text-gray-900">{m.name}</div>
                                        <div className="truncate text-xs text-gray-500">
                                            {m.subject || 'Tanpa subjek'} &middot; {m.phone}
                                        </div>
                                    </div>
                                    <div className="flex shrink-0 items-center gap-3">
                                        <span className="hidden text-xs text-gray-400 sm:inline">
                                            {formatDate(m.created_at)}
                                        </span>
                                        <span
                                            className={`rounded px-2 py-0.5 text-xs font-medium ${
                                                STATUS_STYLE[m.status] || STATUS_STYLE.dibaca
                                            }`}
                                        >
                                            {STATUS_LABEL[m.status] || m.status}
                                        </span>
                                    </div>
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </AdminLayout>
    );
}
