import { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import Field, { inputClass } from '@/Components/Admin/Field';
import ImageInput from '@/Components/Admin/ImageInput';
import GalleryField from '@/Components/Admin/GalleryField';

const rupiah = (value) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);

function HouseTypeForm({ houseType, projects, defaultProjectId }) {
    const isEdit = Boolean(houseType);
    const [fileKey, setFileKey] = useState(0);

    const { data, setData, post, processing, errors } = useForm({
        ...(isEdit ? { _method: 'put' } : {}),
        project_id: houseType?.project_id ?? defaultProjectId ?? '',
        name: houseType?.name ?? '',
        slug: houseType?.slug ?? '',
        building_area: houseType?.building_area ?? '',
        land_area: houseType?.land_area ?? '',
        bedrooms: houseType?.bedrooms ?? 2,
        bathrooms: houseType?.bathrooms ?? 1,
        price: houseType?.price ?? '',
        category: houseType?.category ?? 'subsidi',
        description: houseType?.description ?? '',
        is_published: houseType ? (houseType.is_published ? 1 : 0) : 1,
        thumbnail: null,
        gallery: [],
    });

    const galleryErrorKey = Object.keys(errors).find((key) => key.startsWith('gallery'));

    const submit = (e) => {
        e.preventDefault();

        post(
            isEdit ? route('admin.house-types.update', houseType.id) : route('admin.house-types.store'),
            {
                forceFormData: true,
                preserveScroll: true,
                onSuccess: () => {
                    setData((prev) => ({ ...prev, thumbnail: null, gallery: [] }));
                    setFileKey((n) => n + 1);
                },
            }
        );
    };

    const numberInput = (id, label, extra = {}) => (
        <Field label={label} htmlFor={id} error={errors[id]} hint={extra.hint}>
            <input
                id={id}
                type="number"
                min={extra.min ?? 0}
                value={data[id]}
                onChange={(e) => setData(id, e.target.value)}
                className={inputClass}
            />
        </Field>
    );

    return (
        <form onSubmit={submit} className="rounded-lg bg-white shadow-sm">
            <div className="grid gap-5 p-5 sm:grid-cols-2">
                <Field label="Proyek" htmlFor="project_id" error={errors.project_id}>
                    <select
                        id="project_id"
                        value={data.project_id}
                        onChange={(e) => setData('project_id', e.target.value)}
                        className={inputClass}
                    >
                        <option value="">-- Pilih proyek --</option>
                        {projects.map((project) => (
                            <option key={project.id} value={project.id}>
                                {project.name}
                            </option>
                        ))}
                    </select>
                </Field>

                <Field label="Nama tipe" htmlFor="name" error={errors.name}>
                    <input
                        id="name"
                        type="text"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        placeholder="Mis. Tipe 30/60"
                        className={inputClass}
                    />
                </Field>

                {numberInput('building_area', 'Luas bangunan (m²)', { min: 1 })}
                {numberInput('land_area', 'Luas tanah (m²)', { min: 1 })}
                {numberInput('bedrooms', 'Kamar tidur')}
                {numberInput('bathrooms', 'Kamar mandi')}

                <Field
                    label="Harga (Rupiah)"
                    htmlFor="price"
                    hint={data.price !== '' ? `Tampil: ${rupiah(data.price)}` : 'Isi angka tanpa titik, mis. 150000000'}
                    error={errors.price}
                >
                    <input
                        id="price"
                        type="number"
                        min="0"
                        value={data.price}
                        onChange={(e) => setData('price', e.target.value)}
                        className={inputClass}
                    />
                </Field>

                <Field label="Kategori" htmlFor="category" error={errors.category}>
                    <select
                        id="category"
                        value={data.category}
                        onChange={(e) => setData('category', e.target.value)}
                        className={inputClass}
                    >
                        <option value="subsidi">Subsidi</option>
                        <option value="komersial">Komersial</option>
                    </select>
                </Field>

                <div className="sm:col-span-2">
                    <Field
                        label="Slug (URL)"
                        htmlFor="slug"
                        hint="Kosongkan agar dibuat otomatis dari nama proyek dan nama tipe."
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
                </div>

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

                <div className="sm:col-span-2">
                    <label className="flex items-center gap-2 text-sm text-gray-700">
                        <input
                            type="checkbox"
                            checked={data.is_published === 1}
                            onChange={(e) => setData('is_published', e.target.checked ? 1 : 0)}
                            className="rounded border-gray-300 text-teal-600 focus:ring-teal-600"
                        />
                        Tayangkan di website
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
                            currentUrl={houseType?.thumbnail_url}
                            resetKey={fileKey}
                            onChange={(file) => setData('thumbnail', file)}
                        />
                    </Field>
                </div>

                <div className="sm:col-span-2">
                    <Field label="Galeri foto" htmlFor="gallery">
                        <GalleryField
                            existing={houseType?.gallery ?? []}
                            resetKey={fileKey}
                            onChange={(files) => setData('gallery', files)}
                            error={galleryErrorKey ? errors[galleryErrorKey] : null}
                        />
                    </Field>
                </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-gray-100 px-5 py-4">
                <Link
                    href={route('admin.house-types.index')}
                    className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                    Kembali
                </Link>
                <button
                    type="submit"
                    disabled={processing}
                    className="rounded-md bg-teal-600 px-5 py-2 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-50"
                >
                    {processing ? 'Menyimpan...' : isEdit ? 'Simpan Perubahan' : 'Buat Tipe Rumah'}
                </button>
            </div>
        </form>
    );
}

export default function Form({ houseType, projects, defaultProjectId, status }) {
    return (
        <AdminLayout header={houseType ? 'Ubah Tipe Rumah' : 'Tambah Tipe Rumah'}>
            <Head title={houseType ? 'Ubah Tipe Rumah' : 'Tambah Tipe Rumah'} />

            {status && (
                <div className="mb-4 rounded-md bg-teal-50 px-4 py-3 text-sm text-teal-800">{status}</div>
            )}

            <HouseTypeForm
                key={houseType?.id ?? 'new'}
                houseType={houseType}
                projects={projects}
                defaultProjectId={defaultProjectId}
            />
        </AdminLayout>
    );
}
