import { useEffect, useRef, useState } from 'react';
import { Link, router } from '@inertiajs/react';
import Icon from '@/Components/Site/Icon';
import { LINKS } from '@/Components/Site/links';
import { waLink } from '@/Components/Site/format';

const NAV = [
    { label: 'Beranda', href: '/#beranda', section: 'beranda' },
    { label: 'Tentang Kami', href: LINKS.about, section: 'tentang', page: 'site.about' },
    { label: 'Properti', href: LINKS.properties, section: 'proyek-unggulan', page: 'site.properties' },
    { label: 'KPR & Subsidi', href: LINKS.kpr, section: 'kpr' },
    { label: 'Artikel', href: LINKS.articles, section: 'artikel' },
    { label: 'Kontak', href: LINKS.contact, section: 'konsultasi' },
];

function Brand({ settings, light = false }) {
    const logoSrc = settings?.logo || '/logo.svg';

    const handleNavClick = (event, item, closeMenu = false) => {
        if (isHome && item.section) {
            event.preventDefault();
            lockActiveSection(item.section);
            if (window.location.hash) {
                window.history.replaceState(null, '', window.location.pathname + window.location.search);
            }

            const scrollToTarget = () => {
                if (item.section === 'beranda') {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                    document.getElementById(item.section)?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start',
                    });
                }
            };

            if (closeMenu) {
                setOpen(false);
                window.setTimeout(scrollToTarget, 60);
            } else {
                scrollToTarget();
            }
            return;
        }

        if (closeMenu) {
            setOpen(false);
        }
    };

    return (
        <img
            src={logoSrc}
            alt={settings?.company_name || 'Warna Property'}
            className="h-10 w-auto object-contain"
        />
    );
}

export default function SiteLayout({ site, children }) {
    const { settings, socialLinks, pages, hasFaq } = site;
    const [open, setOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('beranda');
    const [loadingState, setLoadingState] = useState(null);
    const navigationLockRef = useRef(null);
    const whatsapp = waLink(settings.whatsapp_number);
    const isHome = typeof route === 'function' && route().current('home');

    const lockActiveSection = (section) => {
        if (!section) return;

        setActiveSection(section);
        navigationLockRef.current = section;
        window.setTimeout(() => {
            navigationLockRef.current = null;
        }, 1200);
    };

    // Tampilkan animasi Skeleton saat koneksi lambat (> 250ms), lalu ke Empty State jika timeout/gagal
    useEffect(() => {
        let showTimer = null;
        let timeoutTimer = null;

        const startLoading = () => {
            window.clearTimeout(showTimer);
            window.clearTimeout(timeoutTimer);
            showTimer = window.setTimeout(() => setLoadingState('skeleton'), 250);
            timeoutTimer = window.setTimeout(() => setLoadingState('empty'), 12000);
        };

        const showEmpty = () => {
            window.clearTimeout(showTimer);
            window.clearTimeout(timeoutTimer);
            setLoadingState('empty');
        };

        const stopLoading = () => {
            window.clearTimeout(showTimer);
            window.clearTimeout(timeoutTimer);
            setLoadingState(null);
        };

        const removeStart = router.on('start', startLoading);
        const removeFinish = router.on('finish', (event) => {
            if (event.detail.visit.cancelled || event.detail.visit.interrupted) {
                return;
            }
            stopLoading();
        });
        const removeException = router.on('exception', showEmpty);
        const removeInvalid = router.on('invalid', showEmpty);
        window.addEventListener('beforeunload', startLoading);
        window.addEventListener('pageshow', stopLoading);

        return () => {
            stopLoading();
            removeStart();
            removeFinish();
            removeException();
            removeInvalid();
            window.removeEventListener('beforeunload', startLoading);
            window.removeEventListener('pageshow', stopLoading);
        };
    }, []);

    // Gulir halus saat menuju bagian di halaman yang sama (mis. /#tentang)
    // Saat browser di-refresh pada halaman beranda, hapus hash dan kembalikan ke atas (Beranda).
    useEffect(() => {
        const root = document.documentElement;
        const previous = root.style.scrollBehavior;
        root.style.scrollBehavior = 'smooth';

        const navEntry = window.performance?.getEntriesByType?.('navigation')?.[0];
        const isReload = navEntry?.type === 'reload';

        if (isHome && isReload) {
            if ('scrollRestoration' in window.history) {
                window.history.scrollRestoration = 'manual';
            }
            if (window.location.hash) {
                window.history.replaceState(null, '', window.location.pathname + window.location.search);
            }
            setActiveSection('beranda');
            window.scrollTo({ top: 0, behavior: 'auto' });
        } else {
            const targetId = window.location.hash.slice(1);
            if (targetId) {
                requestAnimationFrame(() => {
                    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                });
            }
        }

        return () => {
            root.style.scrollBehavior = previous;
        };
    }, [isHome]);

    useEffect(() => {
        if (!isHome) return undefined;

        const updateActiveSection = () => {
            if (navigationLockRef.current) {
                setActiveSection(navigationLockRef.current);
                return;
            }

            const headerBottom = document.querySelector('header')?.getBoundingClientRect().bottom ?? 64;
            let current = 'beranda';
            let closestTop = Number.NEGATIVE_INFINITY;

            NAV.filter((item) => item.section).forEach((item) => {
                const section = document.getElementById(item.section);
                if (!section) return;

                const top = section.getBoundingClientRect().top;
                if (top <= headerBottom + 40 && top > closestTop) {
                    closestTop = top;
                    current = item.section;
                }
            });

            setActiveSection(current);
        };

        updateActiveSection();
        window.addEventListener('scroll', updateActiveSection, { passive: true });
        window.addEventListener('resize', updateActiveSection);

        return () => {
            window.removeEventListener('scroll', updateActiveSection);
            window.removeEventListener('resize', updateActiveSection);
        };
    }, [isHome]);

    useEffect(() => {
        if (!isHome) return undefined;

        const syncHashSection = () => {
            const targetId = window.location.hash.slice(1);
            if (NAV.some((item) => item.section === targetId)) {
                lockActiveSection(targetId);
            }
        };

        syncHashSection();
        window.addEventListener('hashchange', syncHashSection);

        return () => {
            window.removeEventListener('hashchange', syncHashSection);
        };
    }, [isHome]);

    const isActive = (item) => {
        if (item.section && isHome && activeSection === item.section) return true;
        if (item.page && route().current(item.page)) return true;
        return item.label === 'Tentang Kami' && route().current('site.about');
    };

    const handleNavClick = (event, item, closeMenu = false) => {
        if (isHome && item.section) {
            event.preventDefault();
            lockActiveSection(item.section);
            if (window.location.hash) {
                window.history.replaceState(null, '', window.location.pathname + window.location.search);
            }

            const scrollToTarget = () => {
                if (item.section === 'beranda') {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                    document.getElementById(item.section)?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start',
                    });
                }
            };

            if (closeMenu) {
                setOpen(false);
                window.setTimeout(scrollToTarget, 60);
            } else {
                scrollToTarget();
            }
            return;
        }

        if (closeMenu) {
            setOpen(false);
        }
    };

    return (
        <div className="flex min-h-screen flex-col bg-white text-gray-800">
            <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/95 backdrop-blur">
                <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
                    <a href="/" aria-label="Beranda">
                        <Brand settings={settings} />
                    </a>

                    <nav className="hidden items-center gap-7 lg:flex">
                        {NAV.map((item) => (
                            <a
                                key={item.label}
                                href={isHome && item.section ? `#${item.section}` : item.href}
                                onClick={(event) => handleNavClick(event, item, false)}
                                className={`border-b-2 py-5 text-sm font-medium transition ${isActive(item)
                                        ? 'border-teal-600 text-teal-700'
                                        : 'border-transparent text-gray-600 hover:text-teal-700'
                                    }`}
                            >
                                {item.label}
                            </a>
                        ))}
                    </nav>

                    <div className="flex items-center gap-2">
                        {whatsapp && (
                            <a
                                href={whatsapp}
                                target="_blank"
                                rel="noreferrer"
                                className="hidden items-center gap-2 rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-700 sm:inline-flex"
                            >
                                <Icon name="message-circle" className="h-4 w-4" />
                                Hubungi Kami
                            </a>
                        )}
                        <button
                            type="button"
                            onClick={() => setOpen((value) => !value)}
                            className="rounded-md p-2 text-gray-700 hover:bg-gray-100 lg:hidden"
                            aria-label="Menu"
                        >
                            <Icon name={open ? 'x' : 'menu'} className="h-6 w-6" />
                        </button>
                    </div>
                </div>

                {open && (
                    <nav className="border-t border-gray-100 bg-white px-4 py-3 lg:hidden">
                        {NAV.map((item) => (
                            <a
                                key={item.label}
                                href={isHome && item.section ? `#${item.section}` : item.href}
                                onClick={(event) => handleNavClick(event, item, true)}
                                className={`block rounded-md px-3 py-2 text-sm font-medium hover:bg-teal-50 hover:text-teal-700 ${isActive(item) ? 'bg-teal-50 text-teal-700' : 'text-gray-700'
                                    }`}
                            >
                                {item.label}
                            </a>
                        ))}
                        {whatsapp && (
                            <a
                                href={whatsapp}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-2 block rounded-md bg-teal-600 px-3 py-2 text-center text-sm font-semibold text-white"
                            >
                                Hubungi Kami
                            </a>
                        )}
                    </nav>
                )}
            </header>

            <main className="relative flex-1">
                {loadingState ? (
                    <div role="status" aria-live="polite" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
                        {loadingState === 'skeleton' ? (
                            <div className="animate-pulse space-y-10">
                                {/* Header / Hero Skeleton */}
                                <div className="space-y-4">
                                    <div className="h-3 w-28 rounded-full bg-teal-100" />
                                    <div className="h-8 w-2/3 max-w-md rounded-xl bg-gray-200" />
                                    <div className="h-4 w-full max-w-xl rounded-lg bg-gray-100" />
                                    <div className="h-4 w-4/5 max-w-lg rounded-lg bg-gray-100" />
                                </div>

                                {/* Cards Grid Skeleton */}
                                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                    {[1, 2, 3].map((item) => (
                                        <div
                                            key={item}
                                            className="overflow-hidden rounded-2xl border border-gray-100 bg-white p-4 shadow-sm"
                                        >
                                            <div className="aspect-[16/10] w-full rounded-xl bg-gray-200" />
                                            <div className="mt-4 space-y-3">
                                                <div className="h-3 w-24 rounded-full bg-teal-100" />
                                                <div className="h-5 w-3/4 rounded-lg bg-gray-200" />
                                                <div className="h-3 w-1/2 rounded-lg bg-gray-100" />
                                                <div className="grid grid-cols-4 gap-2 pt-2">
                                                    <div className="h-9 rounded-lg bg-gray-100" />
                                                    <div className="h-9 rounded-lg bg-gray-100" />
                                                    <div className="h-9 rounded-lg bg-gray-100" />
                                                    <div className="h-9 rounded-lg bg-gray-100" />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            /* Empty State saat koneksi gagal / timeout */
                            <div className="mx-auto my-8 max-w-md rounded-2xl border border-dashed border-gray-200 bg-gray-50/70 px-6 py-14 text-center">
                                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                                    <Icon name="home" className="h-7 w-7" />
                                </span>
                                <h3 className="mt-4 text-base font-bold text-gray-900">
                                    Halaman Belum Dapat Dimuat
                                </h3>
                                <p className="mt-1.5 text-xs leading-relaxed text-gray-500">
                                    Koneksi internet tampak lambat atau terputus. Silakan periksa jaringan Anda lalu coba muat ulang.
                                </p>
                                <button
                                    type="button"
                                    onClick={() => window.location.reload()}
                                    className="mt-5 inline-flex items-center gap-2 rounded-lg bg-teal-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-teal-700"
                                >
                                    Muat Ulang
                                </button>
                            </div>
                        )}
                    </div>
                ) : (
                    children
                )}
            </main>

            <footer className="border-t border-gray-100 bg-white">
                <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
                    <div className="md:col-span-1">
                        <Brand settings={settings} />
                        {settings.footer_tagline && (
                            <p className="mt-4 max-w-xs text-sm leading-relaxed text-gray-500">
                                {settings.footer_tagline}
                            </p>
                        )}
                    </div>

                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900">Navigasi</h4>
                        <ul className="mt-4 space-y-2 text-sm text-gray-500">
                            {NAV.map((item) => (
                                <li key={item.label}>
                                    <a
                                        href={isHome && item.section ? `#${item.section}` : item.href}
                                        className="hover:text-teal-700"
                                    >
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900">Informasi</h4>
                        <ul className="mt-4 space-y-2 text-sm text-gray-500">
                            <li>
                                <a href={LINKS.contact} className="hover:text-teal-700">
                                    Hubungi Kami
                                </a>
                            </li>
                            {hasFaq && (
                                <li>
                                    <Link href="/faq" className="hover:text-teal-700">
                                        FAQ
                                    </Link>
                                </li>
                            )}
                            {pages.map((page) => (
                                <li key={page.slug}>
                                    <Link href={`/halaman/${page.slug}`} className="hover:text-teal-700">
                                        {page.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {socialLinks.length > 0 && (
                        <div>
                            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900">Ikuti Kami</h4>
                            <div className="mt-4 flex gap-3">
                                {socialLinks.map((link) => (
                                    <a
                                        key={link.platform}
                                        href={link.url}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label={link.platform}
                                        className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-teal-600 hover:text-white"
                                    >
                                        <Icon name={link.icon} className="h-4 w-4" />
                                    </a>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="border-t border-gray-100">
                    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-gray-400 sm:flex-row sm:px-6">
                        <span>{settings.copyright}</span>
                        <span className="flex items-center gap-1">
                            <Icon name="home" className="h-3.5 w-3.5" />
                            {settings.footer_tagline}
                        </span>
                    </div>
                </div>
            </footer>
        </div>
    );
}
