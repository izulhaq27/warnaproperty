import { useEffect, useState } from 'react';
import { Head, router } from '@inertiajs/react';
import SiteLayout from '@/Layouts/SiteLayout';
import Icon from '@/Components/Site/Icon';
import Pagination from '@/Components/Admin/Pagination';
import { priceShort, waLink } from '@/Components/Site/format';

function Media({ src, alt, className = '' }) {
    if (src) {
        return <img src={src} alt={alt} className={`h-full w-full object-cover ${className}`} />;
    }

    return (
        <div
            className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-teal-100 via-teal-50 to-white text-teal-300 ${className}`}
        >
            <Icon name="home" className="h-16 w-16" strokeWidth={1.2} />
        </div>
    );
}

export default function Properties({ site, houseTypes, projects, filters }) {
    const [search, setSearch] = useState(filters.q || '');
    const [selectedProject, setSelectedProject] = useState(filters.proyek || '');
    const [selectedCategory, setSelectedCategory] = useState(filters.kategori || '');
    const [activeGallery, setActiveGallery] = useState(null);

    useEffect(() => {
        if (!activeGallery) return undefined;

        const closeOnEscape = (event) => {
            if (event.key === 'Escape') setActiveGallery(null);
        };

        window.addEventListener('keydown', closeOnEscape);
        return () => window.removeEventListener('keydown', closeOnEscape);
    }, [activeGallery]);

    function applyFilter(override = {}) {
        const query = {
            q: search,
            proyek: selectedProject,
            kategori: selectedCategory,
            ...override,
        };

        // Bersihkan parameter kosong
        Object.keys(query).forEach((key) => {
            if (!query[key]) delete query[key];
        });

        router.get('/properti', query, {
            preserveState: true,
            preserveScroll: true,
        });
    }

    function handleSearchSubmit(e) {
        e.preventDefault();
        applyFilter({ q: search });
    }

    function handleProjectChange(e) {
        const val = e.target.value;
        setSelectedProject(val);
        applyFilter({ proyek: val });
    }

    function handleCategoryChange(category) {
        const val = selectedCategory === category ? '' : category;
        setSelectedCategory(val);
        applyFilter({ kategori: val });
    }

    return (
        <SiteLayout site={site}>
            <Head title={`Katalog Properti - ${site.settings.company_name || 'Warna Property'}`} />

            {/* Header Banner */}
            <section className="bg-gradient-to-b from-teal-50/70 to-white py-12 border-b border-gray-100">
                <div className="mx-auto max-w-6xl px-4 sm:px-6">
                    <div className="text-xs font-bold uppercase tracking-widest text-teal-600">
                        Pilihan Rumah & Hunian
                    </div>
                    <h1 className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
                        Katalog Properti Kami
                    </h1>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-600">
                        Temukan berbagai pilihan tipe rumah subsidi dan komersial dengan lokasi strategis, spesifikasi unggulan, dan skema pembiayaan mudah.
                    </p>

                    {/* Filter & Search Bar */}
                    <div className="mt-8 grid gap-3 sm:grid-cols-12">
                        <form onSubmit={handleSearchSubmit} className="relative sm:col-span-6">
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari nama tipe rumah, proyek, lokasi..."
                                className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-800 placeholder-gray-400 shadow-sm focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600"
                            />
                            <Icon
                                name="search"
                                className="absolute left-3.5 top-3 h-4 w-4 text-gray-400"
                            />
                        </form>

                        <div className="sm:col-span-6 flex flex-wrap items-center gap-2">
                            <select
                                value={selectedProject}
                                onChange={handleProjectChange}
                                className="w-full max-w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-3 pr-10 text-sm text-gray-700 shadow-sm focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600 sm:w-auto sm:min-w-[220px]"
                            >
                                <option value="">Semua Proyek Perumahan</option>
                                {projects.map((p) => (
                                    <option key={p.id} value={p.slug}>
                                        {p.name}
                                    </option>
                                ))}
                            </select>

                            <button
                                type="button"
                                onClick={() => handleCategoryChange('subsidi')}
                                className={`rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                                    selectedCategory === 'subsidi'
                                        ? 'bg-teal-600 text-white shadow-sm'
                                        : 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                                }`}
                            >
                                Rumah Subsidi
                            </button>

                            <button
                                type="button"
                                onClick={() => handleCategoryChange('komersil')}
                                className={`rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                                    selectedCategory === 'komersil'
                                        ? 'bg-teal-600 text-white shadow-sm'
                                        : 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                                }`}
                            >
                                Komersial
                            </button>

                            {(filters.q || filters.proyek || filters.kategori) && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSearch('');
                                        setSelectedProject('');
                                        setSelectedCategory('');
                                        router.get('/properti');
                                    }}
                                    className="text-xs font-medium text-teal-700 hover:underline"
                                >
                                    Reset
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* List Tipe Rumah */}
            <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
                {houseTypes.data.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50/50 py-16 text-center">
                        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                            <Icon name="home" className="h-6 w-6" />
                        </span>
                        <h3 className="mt-3 text-base font-bold text-gray-900">Properti tidak ditemukan</h3>
                        <p className="mt-1 text-xs text-gray-500">
                            Coba ubah kata kunci pencarian atau reset filter proyek.
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="mb-4 text-xs font-medium text-gray-500">
                            Menampilkan {houseTypes.total} pilihan unit properti
                        </div>

                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {houseTypes.data.map((type) => {
                                const photos = [type.thumbnail_url, ...type.gallery].filter(Boolean);
                                const waConsult = waLink(
                                    site.settings.whatsapp_number,
                                    `Halo Warna Property, saya tertarik dengan unit *${type.name}* di *${type.project_name || 'perumahan Anda'}*. Bisakah kirimkan informasi brosur & simulasi angsuran?`
                                );

                                return (
                                    <div
                                        key={type.id}
                                        className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 transition hover:shadow-md"
                                    >
                                        <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                                            <Media
                                                src={type.thumbnail_url}
                                                alt={type.name}
                                                className="transition duration-500 group-hover:scale-105"
                                            />
                                            {type.category && (
                                                <span className="absolute left-3 top-3 rounded-full bg-teal-600/95 px-3 py-1 text-xs font-semibold capitalize text-white shadow-sm backdrop-blur">
                                                    {type.category}
                                                </span>
                                            )}
                                        </div>

                                        <div className="flex flex-1 flex-col p-5">
                                            <div className="text-xs font-semibold text-teal-600">
                                                {type.project_name}
                                            </div>
                                            <h3 className="mt-1 text-lg font-bold text-gray-900">
                                                {type.name}
                                            </h3>

                                            {type.project_location && (
                                                <div className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                                                    <Icon name="map-pin" className="h-3.5 w-3.5 shrink-0 text-gray-400" />
                                                    <span className="truncate">{type.project_location}</span>
                                                </div>
                                            )}

                                            {/* Spesifikasi Unit */}
                                            <div className="mt-4 grid grid-cols-4 gap-2 rounded-xl bg-gray-50 p-2.5 text-center text-xs text-gray-600">
                                                <div>
                                                    <div className="text-[10px] text-gray-400 uppercase">LT</div>
                                                    <div className="font-bold text-gray-800">{type.land_area ? `${type.land_area}m²` : '-'}</div>
                                                </div>
                                                <div>
                                                    <div className="text-[10px] text-gray-400 uppercase">LB</div>
                                                    <div className="font-bold text-gray-800">{type.building_area ? `${type.building_area}m²` : '-'}</div>
                                                </div>
                                                <div>
                                                    <div className="text-[10px] text-gray-400 uppercase">KT</div>
                                                    <div className="font-bold text-gray-800">{type.bedrooms ?? '-'}</div>
                                                </div>
                                                <div>
                                                    <div className="text-[10px] text-gray-400 uppercase">KM</div>
                                                    <div className="font-bold text-gray-800">{type.bathrooms ?? '-'}</div>
                                                </div>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() => setActiveGallery({ name: type.name, photos })}
                                                disabled={photos.length === 0}
                                                className="mt-3 self-start rounded-lg border border-teal-100 px-3 py-1.5 text-xs font-semibold text-teal-700 transition hover:bg-teal-50 disabled:cursor-not-allowed disabled:border-gray-200 disabled:text-gray-400"
                                            >
                                                Galeri ({photos.length})
                                            </button>

                                            {/* Harga & Tombol Hubungi */}
                                            <div className="mt-auto pt-5 flex items-center justify-between border-t border-gray-100">
                                                <div>
                                                    <div className="text-[10px] uppercase tracking-wider text-gray-400 font-medium">Harga</div>
                                                    <div className="text-base font-extrabold text-teal-700">
                                                        {type.price ? priceShort(type.price) : 'Hubungi Kami'}
                                                    </div>
                                                </div>

                                                {waConsult && (
                                                    <a
                                                        href={waConsult}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="inline-flex items-center gap-1.5 rounded-lg bg-teal-50 px-3.5 py-2 text-xs font-semibold text-teal-700 transition hover:bg-teal-600 hover:text-white"
                                                    >
                                                        <Icon name="message-circle" className="h-4 w-4" />
                                                        Tanya Unit
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="mt-8">
                            <Pagination links={houseTypes.links} />
                        </div>
                    </>
                )}
            </section>

            {activeGallery && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
                    onClick={() => setActiveGallery(null)}
                >
                    <section
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="property-gallery-title"
                        className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white p-5 shadow-xl sm:p-6"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="mb-4 flex items-center justify-between gap-4">
                            <h2 id="property-gallery-title" className="text-lg font-bold text-gray-900">
                                Galeri {activeGallery.name}
                            </h2>
                            <button
                                type="button"
                                onClick={() => setActiveGallery(null)}
                                className="rounded-lg px-3 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-100"
                            >
                                Tutup
                            </button>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2">
                            {activeGallery.photos.map((photo, index) => (
                                <img
                                    key={`${photo}-${index}`}
                                    src={photo}
                                    alt={`${activeGallery.name} - foto ${index + 1}`}
                                    className="max-h-[70vh] w-full rounded-xl object-contain"
                                />
                            ))}
                        </div>
                    </section>
                </div>
            )}
        </SiteLayout>
    );
}

