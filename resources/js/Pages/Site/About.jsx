import { Head } from '@inertiajs/react';
import SiteLayout from '@/Layouts/SiteLayout';
import Icon from '@/Components/Site/Icon';

export default function About({ site }) {
    const { settings } = site;

    return (
        <SiteLayout site={site}>
            <Head title={`Tentang Kami - ${settings.company_name || 'Warna Property'}`}>
                {settings.about_text && (
                    <meta name="description" content={settings.about_text.slice(0, 300)} head-key="description" />
                )}
            </Head>

            <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
                <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
                    <div>
                        <div className="text-xs font-bold uppercase tracking-widest text-teal-600">Tentang Kami</div>
                        <h1 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
                            {settings.company_name || 'Warna Property'}
                        </h1>
                        {settings.about_text && (
                            <p className="mt-6 whitespace-pre-line text-base leading-8 text-gray-600">
                                {settings.about_text}
                            </p>
                        )}

                        {(settings.company_vision || settings.company_mission) && (
                            <div className="mt-8 grid gap-4 sm:grid-cols-2">
                                {settings.company_vision && (
                                    <section className="rounded-2xl bg-gray-50 p-5">
                                        <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                                            <Icon name="eye" className="h-5 w-5 text-teal-600" />
                                            Visi
                                        </div>
                                        <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-gray-600">
                                            {settings.company_vision}
                                        </p>
                                    </section>
                                )}
                                {settings.company_mission && (
                                    <section className="rounded-2xl bg-gray-50 p-5">
                                        <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                                            <Icon name="target" className="h-5 w-5 text-teal-600" />
                                            Misi
                                        </div>
                                        <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-gray-600">
                                            {settings.company_mission}
                                        </p>
                                    </section>
                                )}
                            </div>
                        )}
                    </div>

                    {settings.about_image && (
                        <img
                            src={settings.about_image}
                            alt={settings.company_name || 'Tentang Warna Property'}
                            className="w-full rounded-3xl object-cover shadow-lg"
                        />
                    )}
                </div>
            </article>
        </SiteLayout>
    );
}
