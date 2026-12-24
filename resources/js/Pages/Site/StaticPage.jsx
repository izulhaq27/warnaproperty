import { Head } from '@inertiajs/react';
import SiteLayout from '@/Layouts/SiteLayout';

export default function StaticPage({ site, page }) {
    const paragraphs = page.content.split(/\n\s*\n/).filter((text) => text.trim() !== '');

    return (
        <SiteLayout site={site}>
            <Head title={`${page.title} - ${site.settings.company_name || 'Warna Property'}`} />

            <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
                <h1 className="text-3xl font-bold text-gray-900">{page.title}</h1>

                <div className="mt-8 space-y-4 text-sm leading-relaxed text-gray-600">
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
