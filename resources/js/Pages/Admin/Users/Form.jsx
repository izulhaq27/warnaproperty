import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import Field, { inputClass } from '@/Components/Admin/Field';

function UserForm({ user }) {
    const isEdit = Boolean(user);

    const { data, setData, post, put, processing, errors } = useForm({
        name: user?.name ?? '',
        email: user?.email ?? '',
        role: user?.role ?? 'editor',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();

        if (isEdit) {
            put(route('admin.users.update', user.id), { preserveScroll: true });
        } else {
            post(route('admin.users.store'), { preserveScroll: true });
        }
    };

    return (
        <form onSubmit={submit} className="rounded-lg bg-white shadow-sm">
            <div className="grid gap-5 p-5 sm:grid-cols-2">
                <Field label="Nama" htmlFor="name" error={errors.name}>
                    <input
                        id="name"
                        type="text"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        className={inputClass}
                    />
                </Field>

                <Field label="Email" htmlFor="email" error={errors.email}>
                    <input
                        id="email"
                        type="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        className={inputClass}
                    />
                </Field>

                <div className="sm:col-span-2">
                    <Field
                        label="Role"
                        htmlFor="role"
                        hint={
                            user?.is_self
                                ? 'Anda tidak bisa mengubah role akun Anda sendiri.'
                                : 'Admin: akses penuh termasuk Pengaturan Situs dan Pengguna. Editor: hanya mengelola konten.'
                        }
                        error={errors.role}
                    >
                        <select
                            id="role"
                            value={data.role}
                            disabled={Boolean(user?.is_self)}
                            onChange={(e) => setData('role', e.target.value)}
                            className={`${inputClass} disabled:bg-gray-100`}
                        >
                            <option value="editor">Editor</option>
                            <option value="admin">Admin</option>
                        </select>
                    </Field>
                </div>

                <Field
                    label={isEdit ? 'Password baru' : 'Password'}
                    htmlFor="password"
                    hint={isEdit ? 'Kosongkan jika tidak ingin mengubah password.' : 'Minimal 8 karakter.'}
                    error={errors.password}
                >
                    <input
                        id="password"
                        type="password"
                        autoComplete="new-password"
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        className={inputClass}
                    />
                </Field>

                <Field label="Ulangi password" htmlFor="password_confirmation" error={errors.password_confirmation}>
                    <input
                        id="password_confirmation"
                        type="password"
                        autoComplete="new-password"
                        value={data.password_confirmation}
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        className={inputClass}
                    />
                </Field>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-gray-100 px-5 py-4">
                <Link
                    href={route('admin.users.index')}
                    className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                    Kembali
                </Link>
                <button
                    type="submit"
                    disabled={processing}
                    className="rounded-md bg-teal-600 px-5 py-2 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-50"
                >
                    {processing ? 'Menyimpan...' : isEdit ? 'Simpan Perubahan' : 'Tambah Pengguna'}
                </button>
            </div>
        </form>
    );
}

export default function Form({ user, status }) {
    return (
        <AdminLayout header={user ? 'Ubah Pengguna' : 'Tambah Pengguna'}>
            <Head title={user ? 'Ubah Pengguna' : 'Tambah Pengguna'} />

            {status && (
                <div className="mb-4 rounded-md bg-teal-50 px-4 py-3 text-sm text-teal-800">{status}</div>
            )}

            <UserForm key={user?.id ?? 'new'} user={user} />
        </AdminLayout>
    );
}
