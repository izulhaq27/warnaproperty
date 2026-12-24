import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import Icon from '@/Components/Site/Icon';
import { formatDate } from '@/Components/Site/format';

function whatsappLink(phone) {
    const digits = String(phone || '').replace(/\D/g, '');
    const normalized = digits.startsWith('0') ? `62${digits.slice(1)}` : digits;

    return normalized ? `https://wa.me/${normalized}` : null;
}

export default function Show({ message }) {
    const [status, setStatus] = useState(message.status);
    const whatsapp = whatsappLink(message.phone);

    function updateStatus(event) {
        const value = event.target.value;
        setStatus(value);
        router.patch(route('admin.messages.status', message.id), { status: value }, { preserveScroll: true });
    }

    function deleteMessage() {
        if (window.confirm('Hapus pesan ini?')) {
            router.delete(route('admin.messages.destroy', message.id));
        }
    }

    return (
        <AdminLayout header="Detail Pesan">
            <Head title="Detail Pesan" />

            <div className="mx-auto max-w-3xl">
                <Link
                    href={route('admin.messages.index')}
                    className="inline-flex items-center gap-2 text-sm font-medium text-teal-700 hover:underline"
                >
                    <Icon name="arrow-right" className="h-4 w-4 rotate-180" />
                    Kembali ke pesan masuk
                </Link>

                <section className="mt-5 rounded-lg bg-white p-5 shadow-sm sm:p-7">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                        <div>
                            <h1 className="text-xl font-bold text-gray-900">{message.subject || 'Tanpa subjek'}</h1>
                            <p className="mt-1 text-sm text-gray-500">{formatDate(message.created_at)}</p>
                        </div>
                        <select
                            value={status}
                            onChange={updateStatus}
                            aria-label="Status pesan"
                            className="rounded-md border-gray-300 text-sm focus:border-teal-600 focus:ring-teal-600"
                        >
                            <option value="baru">Baru</option>
                            <option value="dibaca">Dibaca</option>
                            <option value="ditindaklanjuti">Ditindaklanjuti</option>
                        </select>
                    </div>

                    <dl className="mt-6 grid gap-4 border-y border-gray-100 py-5 sm:grid-cols-2">
                        <div>
                            <dt className="text-xs font-medium uppercase text-gray-400">Nama</dt>
                            <dd className="mt-1 text-sm font-medium text-gray-900">{message.name}</dd>
                        </div>
                        <div>
                            <dt className="text-xs font-medium uppercase text-gray-400">Telepon</dt>
                            <dd className="mt-1 text-sm text-gray-900">{message.phone}</dd>
                        </div>
                        {message.email && (
                            <div>
                                <dt className="text-xs font-medium uppercase text-gray-400">Email</dt>
                                <dd className="mt-1 text-sm text-gray-900">{message.email}</dd>
                            </div>
                        )}
                        {(message.project || message.house_type) && (
                            <div>
                                <dt className="text-xs font-medium uppercase text-gray-400">Properti</dt>
                                <dd className="mt-1 text-sm text-gray-900">
                                    {[message.project, message.house_type].filter(Boolean).join(' - ')}
                                </dd>
                            </div>
                        )}
                    </dl>

                    <div className="mt-5">
                        <h2 className="text-sm font-semibold text-gray-900">Isi pesan</h2>
                        <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-gray-700">{message.message}</p>
                    </div>

                    <div className="mt-7 flex flex-wrap justify-between gap-3 border-t border-gray-100 pt-5">
                        {whatsapp && (
                            <a
                                href={whatsapp}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 rounded-md bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
                            >
                                <Icon name="message-circle" className="h-4 w-4" />
                                Hubungi via WhatsApp
                            </a>
                        )}
                        <button
                            type="button"
                            onClick={deleteMessage}
                            className="rounded-md border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50"
                        >
                            Hapus Pesan
                        </button>
                    </div>
                </section>
            </div>
        </AdminLayout>
    );
}
