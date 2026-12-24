import { Head } from '@inertiajs/react';
import SiteLayout from '@/Layouts/SiteLayout';
import Icon from '@/Components/Site/Icon';

export default function Faq({ site, faqs }) {
    return (
        <SiteLayout site={site}>
            <Head title={`FAQ - ${site.settings.company_name || 'Warna Property'}`} />

            <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
                <div className="text-xs font-bold uppercase tracking-widest text-teal-600">
                    FAQ
                </div>
                <h1 className="mt-2 text-3xl font-bold text-gray-900">Pertanyaan yang Sering Diajukan</h1>

                <div className="mt-8 space-y-3">
                    {faqs.length === 0 && <p className="text-sm text-gray-500">Belum ada pertanyaan.</p>}

                    {faqs.map((faq) => (
                        <details
                            key={faq.question}
                            className="group rounded-xl bg-white p-5 shadow-sm ring-1 ring-gray-100 open:ring-teal-200"
                        >
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-gray-900">
                                {faq.question}
                                <Icon
                                    name="chevron-down"
                                    className="h-4 w-4 shrink-0 text-gray-400 transition group-open:rotate-180"
                                />
                            </summary>
                            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-gray-600">{faq.answer}</p>
                        </details>
                    ))}
                </div>
            </section>
        </SiteLayout>
    );
}
