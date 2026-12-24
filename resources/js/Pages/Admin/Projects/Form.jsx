import { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import Field, { inputClass } from '@/Components/Admin/Field';
import ImageInput from '@/Components/Admin/ImageInput';
import GalleryField from '@/Components/Admin/GalleryField';

const rupiah = (value) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);

function ProjectForm({ project }) {
    const isEdit = Boolean(project);
    const [fileKey, setFileKey] = useState(0);

    const { data, setData, post, processing, errors } = useForm({
        ...(isEdit ? { _method: 'put' } : {}),
        name: project?.name ?? '',
        slug: project?.slug ?? '',
        location: project?.location ?? '',
        description: project?.description ?? '',
        status: project?.status ?? 'aktif',
        sort_order: project?.sort_order ?? 0,
        maps_url: project?.maps_url ?? '',
        is_featured: project?.is_featured ? 1 : 0,
        is_published: project ? (project.is_published ? 1 : 0) : 1,
        thumbnail: null,
        gallery: [],
    });

    const galleryErrorKey = Object.keys(errors).find((key) => key.startsWith('gallery'));

    const submit = (e) => {
        e.preventDefault();

        post(isEdit ? route('admin.projects.update', project.id) : route('admin.projects.store'), {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                setData((prev) => ({ ...prev, thumbnail: null, gallery: [] }));
                setFileKey((n) => n + 1);
            },
        });
    };

    return (
        <div className="space-y-6">
            <form onSubmit={submit} className="rounded-lg bg-white shadow-sm">
                <div className="grid gap-5 p-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                        <Field label="Nama proyek" htmlFor="name" error={errors.name}>
                            <input
                                id="name"
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                className={inputClass}
                            />
                        </Field>
                    </div>

                    <Field label="Lokasi" htmlFor="location" error={errors.location}>
                        <input
                            id="location"
                            type="text"
                            value={data.location}
                            onChange={(e) => setData('location', e.target.value)}
                            placeholder="Mis. Sukosewu, Bojonegoro"
                            className={inputClass}
                        />
                    </Field>

                    <Field
                        label="Slug (URL)"
                        htmlFor="slug"
                        hint="Kosongkan agar dibuat otomatis dari nama proyek."
                        error={errors.slug}
                    >
                        <input
                            id="slug"
                            type="text"
                            value={data.slug}
                            onChange={(e) => setData('slug', e.target.value)}
                            className={inputClass}
                        />
                    </Field>

                    <div className="sm:col-span-2">
                        <Field label="Deskripsi" htmlFor="description" error={errors.description}>
                            <textarea
                                id="description"
                                rows={5}
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                className={inputClass}
                            />
                        </Field>
                    </div>

                    <Field label="Status" htmlFor="status" error={errors.status}>
                        <select
                            id="status"
                            value={data.status}
                            onChange={(e) => setData('status', e.target.value)}
                            className={inputClass}
                        >
                            <option value="aktif">Aktif</option>
                            <option value="coming_soon">Segera hadir</option>
                            <option value="sold_out">Sold out</option>
                        </select>
                    </Field>

                    <Field
                        label="Urutan tampil"
                        htmlFor="sort_order"
                        hint="Angka kecil tampil lebih dulu."
                        error={errors.sort_order}
                    >
                        <input
                            id="sort_order"
                            type="number"
                            min="0"
                            value={data.sort_order}
                            onChange={(e) => setData('sort_order', e.target.value)}
                            className={inputClass}
                        />
                    </Field>

                    <div className="sm:col-span-2">
                        <Field label="Link Google Maps" htmlFor="maps_url" error={errors.maps_url}>
                            <input
                                id="maps_url"
                                type="url"
                                value={data.maps_url}
                                onChange={(e) => setData('maps_url', e.target.value)}
                                className={inputClass}
                            />
                        </Field>
                    </div>

                    <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:gap-8">
                        <label className="flex items-center gap-2 text-sm text-gray-700">
                            <input
                                type="checkbox"
                                checked={data.is_published === 1}
                                onChange={(e) => setData('is_published', e.target.checked ? 1 : 0)}
                                className="rounded border-gray-300 text-teal-600 focus:ring-teal-600"
                            />
                            Tayangkan di website
                        </label>
                        <label className="flex items-center gap-2 text-sm text-gray-700">
                            <input
                                type="checkbox"
                                checked={data.is_featured === 1}
                                onChange={(e) => setData('is_featured', e.target.checked ? 1 : 0)}
                                className="rounded border-gray-300 text-teal-600 focus:ring-teal-600"
                            />
                            Tampilkan sebagai proyek unggulan di beranda
                        </label>
                    </div>

                    <div className="sm:col-span-2">
                        <Field
                            label="Foto utama"
                            htmlFor="thumbnail"
                            hint="JPG/PNG/WEBP, maksimal 2 MB. Mengunggah foto baru akan mengganti foto lama."
                            error={errors.thumbnail}
                        >
                            <ImageInput
                                id="thumbnail"
                                currentUrl={project?.thumbnail_url}
                                resetKey={fileKey}
                                onChange={(file) => setData('thumbnail', file)}
                            />
                        </Field>
                    </div>

                    <div className="sm:col-span-2">
                        <Field label="Galeri foto" htmlFor="gallery">
                            <GalleryField
                                existing={project?.gallery ?? []}
                                resetKey={fileKey}
                                onChange={(files) => setData('gallery', files)}
                                error={galleryErrorKey ? errors[galleryErrorKey] : null}
                            />
                        </Field>
                    </div>
                </div>

                <div className="flex items-center justify-end gap-3 border-t border-gray-100 px-5 py-4">
                    <Link
                        href={route('admin.projects.index')}
                        className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                    >
                        Kembali
                    </Link>
                    <button
                        type="submit"
                        disabled={processing}
                        className="rounded-md bg-teal-600 px-5 py-2 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-50"
                    >
                        {processing ? 'Menyimpan...' : isEdit ? 'Simpan Perubahan' : 'Buat Proyek'}
                    </button>
                </div>
            </form>

            {isEdit && (
                <div className="rounded-lg bg-white shadow-sm">
                    <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
                        <h3 className="font-semibold text-gray-900">Tipe rumah di proyek ini</h3>
                        <Link
                            href={route('admin.house-types.create', { project_id: project.id })}
                            className="rounded-md bg-teal-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-teal-700"
                        >
                            + Tambah Tipe
                        </Link>
                    </div>

                    {project.house_types.length === 0 ? (
                        <div className="px-5 py-8 text-center text-sm text-gray-500">
                            Belum ada tipe rumah untuk proyek ini.
                        </div>
                    ) : (
                        <ul className="divide-y divide-gray-100">
                            {project.house_types.map((type) => (
                                <li key={type.id} className="flex items-center justify-between px-5 py-3 text-sm">
                                    <div>
                                        <div className="font-medium text-gray-900">{type.name}</div>
                                        <div className="text-xs capitalize text-gray-500">{type.category}</div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className="text-gray-700">{rupiah(type.price)}</span>
                                        <Link
                                            href={route('admin.house-types.edit', type.id)}
                                            className="font-medium text-teal-700 hover:underline"
                                        >
                                            Ubah
                                        </Link>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            )}
        </div>
    );
}

export default function Form({ project, status }) {
    return (
        <AdminLayout header={project ? 'Ubah Proyek' : 'Tambah Proyek'}>
            <Head title={project ? 'Ubah Proyek' : 'Tambah Proyek'} />

            {status && (
                <div className="mb-4 rounded-md bg-teal-50 px-4 py-3 text-sm text-teal-800">{status}</div>
            )}

            {/* key membuat form dibuat ulang saat berpindah dari "tambah" ke "ubah" */}
            <ProjectForm key={project?.id ?? 'new'} project={project} />
        </AdminLayout>
    );
}
