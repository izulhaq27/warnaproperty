import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Dashboard({ stats }) {
    const cards = [
        { label: 'Proyek', value: stats.projects, href: route('admin.projects.index') },
        { label: 'Tipe Rumah', value: stats.house_types, href: route('admin.house-types.index') },
        { label: 'Artikel', value: stats.articles, href: route('admin.articles.index') },
    ];

    return (
        <AdminLayout header="Dashboard">
            <Head title="Dashboard" />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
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
        </AdminLayout>
    );
}
