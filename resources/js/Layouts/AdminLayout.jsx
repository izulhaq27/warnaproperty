import { useEffect, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';

// heading: judul kelompok menu (bukan link).
const MENU = [
    { label: 'Dashboard', routeName: 'admin.dashboard', match: 'admin.dashboard', roles: ['admin', 'editor'] },
    { label: 'Proyek', routeName: 'admin.projects.index', match: 'admin.projects.*', roles: ['admin', 'editor'] },
    { label: 'Tipe Rumah', routeName: 'admin.house-types.index', match: 'admin.house-types.*', roles: ['admin', 'editor'] },
    { label: 'Artikel', routeName: 'admin.articles.index', match: 'admin.articles.*', roles: ['admin', 'editor'] },
    { label: 'Kategori Artikel', routeName: 'admin.article-categories.index', match: 'admin.article-categories.*', roles: ['admin', 'editor'] },
    { label: 'Pesan Masuk', routeName: 'admin.messages.index', match: 'admin.messages.*', roles: ['admin', 'editor'] },
    { heading: 'Konten Beranda', roles: ['admin', 'editor'] },
    { label: 'Keunggulan', routeName: 'admin.features.index', match: 'admin.features.*', roles: ['admin', 'editor'] },
    { label: 'Statistik', routeName: 'admin.stats.index', match: 'admin.stats.*', roles: ['admin', 'editor'] },
    { label: 'Langkah KPR', routeName: 'admin.kpr-steps.index', match: 'admin.kpr-steps.*', roles: ['admin', 'editor'] },
    { heading: 'Konten Pendukung', roles: ['admin', 'editor'] },
    { label: 'FAQ', routeName: 'admin.faqs.index', match: 'admin.faqs.*', roles: ['admin', 'editor'] },
    { label: 'Halaman Statis', routeName: 'admin.pages.index', match: 'admin.pages.*', roles: ['admin', 'editor'] },
    { label: 'Media Sosial', routeName: 'admin.social-links.index', match: 'admin.social-links.*', roles: ['admin', 'editor'] },
    { heading: 'Pengaturan', roles: ['admin'] },
    { label: 'Pengaturan Situs', routeName: 'admin.settings.edit', match: 'admin.settings.*', roles: ['admin'] },
    { label: 'Pengguna', routeName: 'admin.users.index', match: 'admin.users.*', roles: ['admin'] },
];

function MenuItem({ item }) {
    if (item.heading) {
        return (
            <div className="px-3 pb-1 pt-4 text-[11px] font-semibold uppercase tracking-wide text-gray-400">
                {item.heading}
            </div>
        );
    }

    const base = 'flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium';
    const active = route().current(item.match);

    return (
        <Link
            href={route(item.routeName)}
            className={`${base} ${
                active ? 'bg-teal-50 text-teal-700' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            }`}
        >
            {item.label}
        </Link>
    );
}

export default function AdminLayout({ header, children }) {
    const page = usePage();
    const { auth, flash, status: pageStatus, error: pageError } = page.props;
    const user = auth.user;
    const [open, setOpen] = useState(false);
    const [toast, setToast] = useState(null);

    const statusMessage = flash?.status || pageStatus || null;
    const errorMessage = flash?.error || pageError || null;

    useEffect(() => {
        if (statusMessage) {
            setToast({ type: 'success', text: statusMessage });
        } else if (errorMessage) {
            setToast({ type: 'error', text: errorMessage });
        } else {
            return undefined;
        }

        const timer = window.setTimeout(() => setToast(null), 4000);
        return () => window.clearTimeout(timer);
    }, [page.props]);

    const items = MENU.filter((item) => item.roles.includes(user.role));

    return (
        <div className="min-h-screen bg-gray-100">
            {open && (
                <div
                    className="fixed inset-0 z-30 bg-black/40 lg:hidden"
                    onClick={() => setOpen(false)}
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-gray-200 bg-white transition-transform lg:translate-x-0 ${
                    open ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="flex h-16 items-center border-b border-gray-200 px-5">
                    <Link href="/" className="inline-flex items-center transition-opacity hover:opacity-90">
                        <img
                            src="/logo.svg"
                            alt="Warna Property"
                            className="h-9 w-auto object-contain"
                        />
                    </Link>
                </div>

                <nav className="flex-1 space-y-1 overflow-y-auto p-3">
                    {items.map((item) => (
                        <MenuItem key={item.heading ?? item.label} item={item} />
                    ))}
                </nav>

                <div className="border-t border-gray-200 p-3">
                    <div className="mb-2 px-3">
                        <div className="truncate text-sm font-medium text-gray-900">{user.name}</div>
                        <div className="truncate text-xs text-gray-500">
                            {user.email} &middot; {user.role}
                        </div>
                    </div>
                    <Link
                        href={route('profile.edit')}
                        className="block rounded-md px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                        Profil
                    </Link>
                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        className="block w-full rounded-md px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                    >
                        Keluar
                    </Link>
                </div>
            </aside>

            <div className="lg:pl-64">
                <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-gray-200 bg-white px-4 sm:px-6">
                    <button
                        type="button"
                        className="rounded-md p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
                        onClick={() => setOpen(true)}
                        aria-label="Buka menu"
                    >
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                    <div className="text-lg font-semibold text-gray-900">{header}</div>
                </header>

                <main className="p-4 sm:p-6">{children}</main>
            </div>

            {toast && (
                <div
                    role="status"
                    aria-live="polite"
                    className={`fixed right-4 top-20 z-50 flex max-w-sm items-center gap-3 rounded-xl border px-4 py-3 shadow-lg transition-all ${
                        toast.type === 'error'
                            ? 'border-red-200 bg-white text-red-800'
                            : 'border-teal-200 bg-white text-gray-800'
                    }`}
                >
                    <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                            toast.type === 'error'
                                ? 'bg-red-100 text-red-600'
                                : 'bg-teal-100 text-teal-600'
                        }`}
                    >
                        {toast.type === 'error' ? (
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                        )}
                    </span>
                    <span className="text-sm font-medium">{toast.text}</span>
                    <button
                        type="button"
                        onClick={() => setToast(null)}
                        className="ml-1 rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                        aria-label="Tutup notifikasi"
                    >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            )}
        </div>
    );
}
