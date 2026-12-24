import { Head, Link } from '@inertiajs/react';
import SiteLayout from '@/Layouts/SiteLayout';
import Icon from '@/Components/Site/Icon';
import { formatDate } from '@/Components/Site/format';

export default function Article({ site, article }) {
    const paragraphs = article.content.split(/\n\s*\n/).filter((text) => text.trim() !== '');

    return (
        <SiteLayout site={site}>
            <Head title={`${article.meta_title || article.title} - ${site.settings.company_name || 'Warna Property'}`}>
                {article.meta_description && (
                    <meta name="description" content={article.meta_description} head-key="description" />
                )}
            </Head>

            <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
                <Link
                    href="/#artikel"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800"
                >
                    <Icon name="arrow-right" className="h-4 w-4 rotate-180" />
                    Kembali ke artikel
                </Link>

                <header className="mt-8">
                    {article.category && (
                        <div className="text-xs font-bold uppercase tracking-widest text-teal-600">
                            {article.category}
                        </div>
                    )}
                    <h1 className="mt-2 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
                        {article.title}
                    </h1>
                    <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
                        <Icon name="calendar" className="h-4 w-4" />
                        {formatDate(article.published_at)}
                    </div>
                </header>

                {article.thumbnail_url && (
                    <img
                        src={article.thumbnail_url}
                        alt={article.title}
                        className="mt-8 aspect-[16/9] w-full rounded-2xl object-cover"
                    />
                )}

                {article.excerpt && (
                    <p className="mt-8 text-lg leading-relaxed text-gray-600">{article.excerpt}</p>
                )}

                <div className="mt-8 space-y-5 text-base leading-8 text-gray-700">
                    {paragraphs.map((text, index) => (
                        <p key={index} className="whitespace-pre-line">
                            {text}
                        </p>
                    ))}
                </div>
            </article>
        </SiteLayout>
    );
}
