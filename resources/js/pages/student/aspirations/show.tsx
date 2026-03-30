import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

interface Aspiration {
    id: number;
    description: string;
    photo_url: string | null;
    status: 'pending' | 'in_progress' | 'completed' | 'rejected';
    feedback: string | null;
    repair_progress: string | null;
    created_at: string;
    category: {
        id: number;
        name: string;
    };
}

const statusLabels: Record<string, string> = {
    pending: 'Menunggu',
    in_progress: 'Sedang Diproses',
    completed: 'Selesai',
    rejected: 'Ditolak',
};

const statusColors: Record<string, string> = {
    pending:
        'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-500',
    in_progress:
        'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-500',
    completed:
        'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-500',
    rejected: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-500',
};

export default function Show({ aspiration }: { aspiration: Aspiration }) {
    return (
        <>
            <Head title="Detail Aspirasi" />

            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">
                        Detail Aspirasi #{aspiration.id}
                    </h1>
                    <Button variant="outline" asChild>
                        <Link href="/siswa/aspirations">Kembali</Link>
                    </Button>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {/* Data Laporan Saya */}
                    <div className="space-y-4 rounded-md border bg-card p-6 text-card-foreground">
                        <h2 className="border-b pb-2 text-lg font-semibold">
                            Laporan Saya
                        </h2>

                        <div>
                            <p className="text-sm text-muted-foreground">
                                Status Pengerjaan
                            </p>
                            <span
                                className={`mt-1 inline-block rounded-full px-3 py-1 text-sm font-medium ${statusColors[aspiration.status]}`}
                            >
                                {statusLabels[aspiration.status]}
                            </span>
                        </div>

                        <div>
                            <p className="text-sm text-muted-foreground">
                                Kategori Laporan
                            </p>
                            <p className="mt-1 font-medium">
                                {aspiration.category?.name || 'Lainnya'}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-muted-foreground">
                                Tanggal Pengajuan
                            </p>
                            <p className="mt-1 font-medium">
                                {new Date(aspiration.created_at).toLocaleString(
                                    'id-ID',
                                )}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-muted-foreground">
                                Deskripsi / Detail
                            </p>
                            <div className="mt-2 rounded-md bg-muted p-3 text-sm whitespace-pre-wrap">
                                {aspiration.description}
                            </div>
                        </div>

                        <div>
                            <p className="text-sm text-muted-foreground">
                                Foto Pendukung
                            </p>
                            {aspiration.photo_url ? (
                                <div className="mt-2 space-y-3">
                                    <img
                                        src={aspiration.photo_url}
                                        alt={`Foto pendukung aspirasi #${aspiration.id}`}
                                        className="max-h-80 w-full rounded-md border object-cover"
                                    />
                                    <a
                                        href={aspiration.photo_url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex text-sm font-medium text-primary underline underline-offset-4"
                                    >
                                        Lihat ukuran penuh
                                    </a>
                                </div>
                            ) : (
                                <p className="mt-1 text-sm text-muted-foreground italic">
                                    Tidak ada foto yang dilampirkan.
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Feedback dan Progress */}
                    <div className="space-y-6 rounded-md border bg-card p-6 text-card-foreground">
                        <h2 className="border-b pb-2 text-lg font-semibold">
                            Tindak Lanjut & Umpan Balik
                        </h2>

                        <div>
                            <p className="mb-2 text-sm text-muted-foreground">
                                Progres Perbaikan Infrastruktur
                            </p>
                            {aspiration.repair_progress ? (
                                <div className="rounded-lg border bg-muted/60 p-4 text-sm whitespace-pre-wrap">
                                    {aspiration.repair_progress}
                                </div>
                            ) : (
                                <p className="text-sm text-muted-foreground italic">
                                    Belum ada pembaruan mengenai progres
                                    perbaikan.
                                </p>
                            )}
                        </div>

                        <div>
                            <p className="mb-2 text-sm text-muted-foreground">
                                Pesan Umpan Balik dari Admin
                            </p>
                            {aspiration.feedback ? (
                                <div className="rounded-r-lg border-l-4 border-primary bg-primary/10 p-4 text-sm whitespace-pre-wrap">
                                    {aspiration.feedback}
                                </div>
                            ) : (
                                <p className="text-sm text-muted-foreground italic">
                                    Admin belum memberikan umpan balik terkait
                                    aspirasi ini.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

Show.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/siswa/dashboard' },
        { title: 'Aspirasi Saya', href: '/siswa/aspirations' },
        { title: 'Detail', href: '#' },
    ],
};
