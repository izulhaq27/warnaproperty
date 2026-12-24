import { Head, Link } from '@inertiajs/react';

export default function Welcome({ auth }) {
    return (
        <>
            <Head title="Warna Property Indonesia" />

            <div className="flex min-h-screen flex-col bg-gradient-to-b from-teal-50 to-white">
                <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
                    <Link href="/" className="inline-flex items-center transition-opacity hover:opacity-90">
                        <img
                            src="/logo.svg"
                            alt="Warna Property"
                            className="h-10 w-auto sm:h-11 object-contain"
                        />
                    </Link>

                    {auth.user ? (
                        <Link
                            href={route('dashboard')}
                            className="rounded-md bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
                        >
                            Dashboard
                        </Link>
                    ) : (
                        <Link
                            href={route('login')}
                            className="rounded-md border border-teal-600 px-4 py-2 text-sm font-semibold text-teal-700 hover:bg-teal-50"
                        >
                            Masuk Admin
                        </Link>
                    )}
                </header>

                <main className="flex flex-1 items-center justify-center px-6">
                    <div className="max-w-2xl text-center">
                        <p className="text-sm font-semibold uppercase tracking-widest text-teal-600">
                            Developer Real Estate
                        </p>
                        <h1 className="mt-3 text-4xl font-bold text-gray-900 sm:text-5xl">
                            Wujudkan Hunian Impian Bersama Warna Property
                        </h1>
                        <p className="mt-4 text-gray-600">
                            Website resmi kami sedang dalam pengembangan. Segera hadir dengan informasi
                            proyek, tipe rumah, dan layanan KPR.
                        </p>
                    </div>
                </main>

                <footer className="py-6 text-center text-sm text-gray-500">
                    &copy; {new Date().getFullYear()} Warna Property Indonesia
                </footer>
            </div>
        </>
    );
}