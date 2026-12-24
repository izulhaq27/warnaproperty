import { Head } from '@inertiajs/react';
import SiteLayout from '@/Layouts/SiteLayout';
import Icon from '@/Components/Site/Icon';
import { LINKS } from '@/Components/Site/links';
import { formatDate, priceShort, waLink } from '@/Components/Site/format';

const container = 'mx-auto max-w-6xl px-4 sm:px-6';

// Gambar, atau placeholder bergradasi jika belum ada foto yang diunggah
function Media({ src, alt, className = '', icon = 'home' }) {
    if (src) {
        return <img src={src} alt={alt} className={`h-full w-full object-cover ${className}`} />;
    }

    return (
        <div
            className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-teal-100 via-teal-50 to-white text-teal-300 ${className}`}
        >
            <Icon name={icon} className="h-16 w-16" strokeWidth={1.2} />
        </div>
    );
}

function SectionHeading({ eyebrow, title, linkLabel, href }) {
    return (
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
                <div className="text-xs font-bold uppercase tracking-widest text-teal-600">
                    {eyebrow}
                </div>
                <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">{title}</h2>
            </div>
            {linkLabel && (
                <a
                    href={href}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:underline"
                >
                    {linkLabel}
                    <Icon name="arrow-right" className="h-4 w-4" />
                </a>
            )}
        </div>
    );
}

// Dua kata terakhir judul diberi warna aksen, seperti pada desain
function AccentTitle({ text }) {
    const words = (text || '').split(' ');

    if (words.length < 3) return text;

    return (
        <>
            {words.slice(0, -2).join(' ')} <span className="text-teal-600">{words.slice(-2).join(' ')}</span>
        </>
    );
}

function Hero({ settings }) {
    return (
        <section id="beranda" className="scroll-mt-20 bg-gradient-to-b from-teal-50/60 to-white">
            <div className={`${container} grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-16`}>
                <div>
                    {settings.hero_badge && (
                        <div className="text-xs font-bold uppercase tracking-widest text-teal-600">
                            {settings.hero_badge}
                        </div>
                    )}
                    <h1 className="mt-4 text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl">
                        <AccentTitle text={settings.hero_title} />
                    </h1>
                    <p className="mt-5 max-w-lg text-base leading-relaxed text-gray-600">{settings.hero_subtitle}</p>

                    <div className="mt-8 flex flex-wrap gap-3">
                        <a
                            href={LINKS.properties}
                            className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700"
                        >
                            <Icon name="home" className="h-4 w-4" />
                            Lihat Properti
                        </a>
                        <a
                            href={LINKS.about}
                            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:border-teal-600 hover:text-teal-700"
                        >
                            Tentang Kami
                            <Icon name="arrow-right" className="h-4 w-4" />
                        </a>
                    </div>
                </div>

                <div className="relative">
                    <div className="aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
                        <Media src={settings.hero_image} alt="Hunian Warna Property" />
                    </div>

                    {(settings.hero_card_label || settings.hero_card_text) && (
                        <div className="absolute -top-4 right-4 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-lg sm:right-6">
                            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                                <Icon name="home" className="h-5 w-5" />
                            </span>
                            <div>
                                <div className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">
                                    {settings.hero_card_label}
                                </div>
                                <div className="text-sm font-bold text-gray-900">{settings.hero_card_text}</div>
                            </div>
                            <a
                                href={LINKS.properties}
                                aria-label="Lihat properti"
                                className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-600 text-white hover:bg-teal-700"
                            >
                                <Icon name="arrow-right" className="h-4 w-4" />
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}

function Features({ features }) {
    if (features.length === 0) return null;

    return (
        <section className={`${container} py-6`}>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {features.map((feature) => (
                    <div
                        key={feature.title}
                        className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100"
                    >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                            <Icon name={feature.icon} className="h-5 w-5" />
                        </span>
                        <div>
                            <h3 className="text-sm font-bold text-gray-900">{feature.title}</h3>
                            <p className="mt-1 text-xs leading-relaxed text-gray-500">{feature.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

const STATUS_LABEL = { coming_soon: 'Segera hadir', sold_out: 'Sold out' };

function FeaturedProjects({ projects }) {
    if (projects.length === 0) return null;

    return (
        <section id="proyek-unggulan" className={`${container} scroll-mt-20 py-14`}>
            <SectionHeading
                eyebrow="Proyek Unggulan"
                title="Pilihan Hunian Terbaik untuk Masa Depan Anda"
                linkLabel="Lihat Semua Properti"
                href={LINKS.properties}
            />

            <div className="grid gap-6 md:grid-cols-2">
                {projects.map((project) => (
                    <a
                        key={project.id}
                        href={LINKS.properties}
                        className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 transition hover:shadow-lg"
                    >
                        <div className="relative aspect-[16/10] overflow-hidden">
                            <Media
                                src={project.thumbnail_url}
                                alt={project.name}
                                className="transition duration-500 group-hover:scale-105"
                            />
                            <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-teal-600 px-3 py-1 text-xs font-semibold text-white">
                                <Icon name="home" className="h-3 w-3" />
                                {project.name}
                            </span>
                            {STATUS_LABEL[project.status] && (
                                <span className="absolute right-3 top-3 rounded-full bg-amber-500 px-3 py-1 text-xs font-semibold text-white">
                                    {STATUS_LABEL[project.status]}
                                </span>
                            )}
                        </div>

                        <div className="p-5">
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900">{project.name}</h3>
                                    <div className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                                        <Icon name="map-pin" className="h-3.5 w-3.5" />
                                        {project.location}
                                    </div>
                                </div>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-600 transition group-hover:bg-teal-600 group-hover:text-white">
                                    <Icon name="arrow-right" className="h-4 w-4" />
                                </span>
                            </div>

                            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-600">
                                <span className="flex items-center gap-1">
                                    <Icon name="home" className="h-3.5 w-3.5 text-teal-600" />
                                    {project.types_label || '-'}
                                </span>
                                <span className="flex items-center gap-1 font-semibold text-gray-800">
                                    <Icon name="tag" className="h-3.5 w-3.5 text-teal-600" />
                                    {project.starting_price
                                        ? `Harga mulai ${priceShort(project.starting_price)}`
                                        : 'Hubungi kami untuk harga'}
                                </span>
                            </div>
                        </div>
                    </a>
                ))}
            </div>
        </section>
    );
}

function About({ settings, stats }) {
    return (
        <section id="tentang" className="scroll-mt-20 bg-gray-50/60 py-14">
            <div className={`${container} grid items-center gap-10 lg:grid-cols-2`}>
                <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-teal-600">
                        Tentang Kami
                    </div>
                    <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">{settings.company_name}</h2>
                    <p className="mt-4 text-sm leading-relaxed text-gray-600">{settings.about_text}</p>

                    <a
                        href={LINKS.aboutPage}
                        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"
                    >
                        Selengkapnya
                        <Icon name="arrow-right" className="h-4 w-4" />
                    </a>

                    {stats.length > 0 && (
                        <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
                            {stats.map((stat) => (
                                <div key={stat.label}>
                                    <div className="text-3xl font-extrabold text-teal-600">{stat.value}</div>
                                    <div className="mt-1 max-w-[7rem] text-xs text-gray-500">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div>
                    <div className="aspect-[16/10] overflow-hidden rounded-3xl shadow-lg">
                        <Media src={settings.about_image} alt={settings.company_name} icon="building-2" />
                    </div>

                    {(settings.company_vision || settings.company_mission) && (
                        <div className="mt-4 grid gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100 sm:grid-cols-2">
                            {settings.company_vision && (
                                <div className="flex gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                                        <Icon name="eye" className="h-5 w-5" />
                                    </span>
                                    <div>
                                        <div className="text-xs font-bold uppercase tracking-wide text-gray-900">Visi</div>
                                        <p className="mt-1 text-xs leading-relaxed text-gray-500">
                                            {settings.company_vision}
                                        </p>
                                    </div>
                                </div>
                            )}
                            {settings.company_mission && (
                                <div className="flex gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                                        <Icon name="target" className="h-5 w-5" />
                                    </span>
                                    <div>
                                        <div className="text-xs font-bold uppercase tracking-wide text-gray-900">Misi</div>
                                        <p className="mt-1 text-xs leading-relaxed text-gray-500">
                                            {settings.company_mission}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}

function Kpr({ settings, steps }) {
    if (steps.length === 0) return null;

    return (
        <section id="kpr" className="scroll-mt-20 bg-gray-50/60 py-14">
            <div className={`${container} grid items-center gap-10 lg:grid-cols-5`}>
                <div className="lg:col-span-2">
                    <div className="text-xs font-bold uppercase tracking-widest text-teal-600">
                        KPR &amp; Rumah Subsidi
                    </div>
                    <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">{settings.kpr_title}</h2>
                    <p className="mt-4 text-sm leading-relaxed text-gray-600">{settings.kpr_text}</p>
                    <a
                        href={LINKS.subsidizedProperties}
                        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"
                    >
                        Pelajari Lebih Lanjut
                        <Icon name="arrow-right" className="h-4 w-4" />
                    </a>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-4">
                    {steps.map((step, index) => (
                        <div key={step.title} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
                            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                                <Icon name={step.icon} className="h-5 w-5" />
                            </span>
                            <h3 className="mt-3 text-sm font-bold text-gray-900">
                                {index + 1}. {step.title}
                            </h3>
                            <p className="mt-1 text-xs leading-relaxed text-gray-500">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function Articles({ articles }) {
    if (articles.length === 0) return null;

    return (
        <section id="artikel" className={`${container} scroll-mt-20 py-14`}>
            <SectionHeading
                eyebrow="Artikel Terbaru"
                title="Informasi & Tips Seputar Properti"
                linkLabel="Lihat Semua Artikel"
                href={LINKS.articles}
            />

            <div className="grid gap-6 md:grid-cols-3">
                {articles.map((article) => (
                    <a
                        key={article.id}
                    href={`/artikel/${article.slug}`}
                        className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 transition hover:shadow-lg"
                    >
                        <div className="relative aspect-[16/10] overflow-hidden">
                            <Media
                                src={article.thumbnail_url}
                                alt={article.title}
                                icon="file-text"
                                className="transition duration-500 group-hover:scale-105"
                            />
                            {article.category && (
                                <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-xs font-semibold text-teal-700">
                                    {article.category}
                                </span>
                            )}
                        </div>
                        <div className="p-5">
                            <h3 className="text-sm font-bold leading-snug text-gray-900 group-hover:text-teal-700">
                                {article.title}
                            </h3>
                            <div className="mt-3 flex items-center gap-1 text-xs text-gray-400">
                                <Icon name="calendar" className="h-3.5 w-3.5" />
                                {formatDate(article.published_at)}
                            </div>
                        </div>
                    </a>
                ))}
            </div>
        </section>
    );
}

function FaqSection({ faqs }) {
    if (faqs.length === 0) return null;

    return (
        <section id="faq" className={`${container} scroll-mt-20 py-14`}>
            <div className="mx-auto max-w-3xl">
                <div className="text-xs font-bold uppercase tracking-widest text-teal-600">FAQ</div>
                <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
                    Pertanyaan yang Sering Diajukan
                </h2>
                <div className="mt-8 space-y-3">
                    {faqs.map((faq) => (
                        <details
                            key={faq.id}
                            className="group rounded-xl bg-white p-5 shadow-sm ring-1 ring-gray-100 open:ring-teal-200"
                        >
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-gray-900">
                                {faq.question}
                                <Icon
                                    name="chevron-down"
                                    className="h-4 w-4 shrink-0 text-gray-400 transition group-open:rotate-180"
                                />
                            </summary>
                            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-gray-600">
                                {faq.answer}
                            </p>
                        </details>
                    ))}
                </div>
                <a href="/faq" className="mt-5 inline-flex text-sm font-semibold text-teal-700 hover:underline">
                    Lihat semua FAQ
                </a>
            </div>
        </section>
    );
}

function Cta({ settings }) {
    const whatsapp = waLink(settings.whatsapp_number);
    const address = settings.address?.trim();
    const configuredMapsUrl = settings.maps_url?.trim();
    const mapsLink = address
        ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
        : null;
    const mapEmbedUrl =
        configuredMapsUrl && /^https:\/\/(www\.)?google\.com\/maps\/embed(?:[/?#]|$)/i.test(configuredMapsUrl)
            ? configuredMapsUrl
            : null;

    return (
        <section id="konsultasi" className={`${container} scroll-mt-20 pb-16 pt-4`}>
            <div className="grid min-w-0 grid-cols-1 items-stretch gap-8 overflow-hidden rounded-3xl bg-gradient-to-br from-teal-50 to-emerald-50 p-4 ring-1 ring-teal-100 sm:p-10 lg:grid-cols-2">
                <div className="min-w-0">
                    <div className="text-xs font-bold uppercase tracking-widest text-teal-600">
                        Konsultasi Sekarang
                    </div>
                    <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">{settings.cta_title}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-gray-600">{settings.cta_text}</p>

                    {whatsapp && (
                        <a
                            href={whatsapp}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700"
                        >
                            <Icon name="message-circle" className="h-4 w-4" />
                            Chat WhatsApp
                        </a>
                    )}

                    <div className="mt-6 space-y-1.5 text-sm text-gray-600">
                        {settings.phone && (
                            <div className="flex items-center gap-2">
                                <Icon name="phone" className="h-4 w-4 text-teal-600" />
                                {settings.phone}
                            </div>
                        )}
                        {settings.email && (
                            <div className="flex items-center gap-2">
                                <Icon name="mail" className="h-4 w-4 text-teal-600" />
                                {settings.email}
                            </div>
                        )}
                        {settings.address && (
                            <div className="flex items-center gap-2">
                                <Icon name="map-pin" className="h-4 w-4 text-teal-600" />
                                {settings.address}
                            </div>
                        )}
                    </div>
                </div>

                <div
                    className="relative isolate h-[22rem] w-full min-w-0 overflow-hidden rounded-2xl shadow-lg sm:h-96 lg:h-full lg:min-h-[360px]"
                    style={{ width: '100%', minWidth: 0 }}
                >
                    {mapEmbedUrl ? (
                        <iframe
                            src={mapEmbedUrl}
                            title={`Lokasi Warna Property${address ? ` - ${address}` : ''}`}
                            className="absolute inset-0 block h-full w-full border-0"
                            style={{
                                position: 'absolute',
                                inset: 0,
                                width: '100%',
                                height: '100%',
                                minWidth: 0,
                                maxWidth: '100%',
                                border: 0,
                            }}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            allowFullScreen
                        />
                    ) : (
                        <Media src={settings.cta_image} alt="Lokasi Warna Property" icon="map-pin" />
                    )}
                    {mapsLink && (
                        <a
                            href={mapsLink}
                            target="_blank"
                            rel="noreferrer"
                            className="absolute bottom-3 right-3 rounded-lg bg-white/95 px-3 py-2 text-xs font-semibold text-teal-700 shadow hover:bg-white"
                        >
                            Buka di Google Maps
                        </a>
                    )}
                </div>
            </div>
        </section>
    );
}

export default function Home({ site, featuredProjects, features, stats, kprSteps, articles, faqs }) {
    const { settings } = site;

    return (
        <SiteLayout site={site}>
            <Head title={settings.company_name || 'Warna Property'}>
                <meta name="description" content={settings.hero_subtitle || ''} />
            </Head>

            <Hero settings={settings} />
            <Features features={features} />
            <FeaturedProjects projects={featuredProjects} />
            <About settings={settings} stats={stats} />
            <Kpr settings={settings} steps={kprSteps} />
            <Articles articles={articles} />
            <Cta settings={settings} />
            <FaqSection faqs={faqs} />
        </SiteLayout>
    );
}
