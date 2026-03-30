import { Head, Link, usePage } from '@inertiajs/react';
import { ClipboardList, LogIn, ShieldCheck, Wrench } from 'lucide-react';
import { dashboard, login } from '@/routes';

export default function Welcome() {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Portal Pengaduan Sarana Sekolah" />

            <div className="min-h-screen bg-slate-950 px-6 py-10 text-white">
                <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
                    <header className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium tracking-[0.24em] text-cyan-300 uppercase">
                                UKK Nasional
                            </p>
                            <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
                                Portal Pengaduan Sarana Sekolah
                            </h1>
                        </div>

                        {auth.user ? (
                            <Link
                                href={dashboard()}
                                className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                            >
                                <ShieldCheck className="h-4 w-4" />
                                Buka Dashboard
                            </Link>
                        ) : (
                            <Link
                                href={login()}
                                className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2 text-sm font-semibold transition hover:border-cyan-300 hover:text-cyan-300"
                            >
                                <LogIn className="h-4 w-4" />
                                Login Admin
                            </Link>
                        )}
                    </header>

                    <main className="grid gap-6 lg:grid-cols-[1.3fr_0.9fr]">
                        <section className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
                            <p className="mb-3 text-sm font-medium text-cyan-300">
                                Layanan pelaporan fasilitas sekolah
                            </p>
                            <h2 className="max-w-2xl text-4xl leading-tight font-bold">
                                Pantau aspirasi, percepat tindak lanjut, dan
                                rapikan komunikasi antara siswa dan sekolah.
                            </h2>
                            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
                                Sistem ini dirancang untuk membantu siswa
                                melaporkan kerusakan atau kebutuhan sarana
                                sekolah, sekaligus memudahkan admin memantau
                                status penanganan secara terpusat.
                            </p>

                            <div className="mt-8 flex flex-wrap gap-3">
                                <Link
                                    href="/siswa/login"
                                    className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                                >
                                    <ClipboardList className="h-4 w-4" />
                                    Masuk sebagai Siswa
                                </Link>
                                <Link
                                    href={login()}
                                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold transition hover:border-cyan-300 hover:text-cyan-300"
                                >
                                    <ShieldCheck className="h-4 w-4" />
                                    Masuk sebagai Admin
                                </Link>
                            </div>
                        </section>

                        <section className="grid gap-4">
                            {[
                                {
                                    icon: ClipboardList,
                                    title: 'Pelaporan terstruktur',
                                    description:
                                        'Siswa dapat mengajukan aspirasi dan pengaduan sarana dengan alur yang jelas.',
                                },
                                {
                                    icon: Wrench,
                                    title: 'Tindak lanjut lebih cepat',
                                    description:
                                        'Admin dapat melihat antrean pengaduan dan memprioritaskan penanganan.',
                                },
                                {
                                    icon: ShieldCheck,
                                    title: 'Riwayat lebih rapi',
                                    description:
                                        'Semua laporan tersimpan dalam satu sistem dan mudah ditelusuri kembali.',
                                },
                            ].map((item) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={item.title}
                                        className="rounded-2xl border border-white/10 bg-white/5 p-5"
                                    >
                                        <div className="mb-3 inline-flex rounded-xl bg-cyan-400/15 p-3 text-cyan-300">
                                            <Icon className="h-5 w-5" />
                                        </div>
                                        <h3 className="text-lg font-semibold">
                                            {item.title}
                                        </h3>
                                        <p className="mt-2 text-sm leading-6 text-slate-300">
                                            {item.description}
                                        </p>
                                    </div>
                                );
                            })}
                        </section>
                    </main>
                </div>
            </div>
        </>
    );
}
