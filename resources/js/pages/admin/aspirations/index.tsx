import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

interface Aspiration {
    id: number;
    description: string;
    status: 'pending' | 'in_progress' | 'completed' | 'rejected';
    created_at: string;
    student: {
        id: number;
        name: string;
        nis: string;
    };
    category: {
        id: number;
        name: string;
    };
}

interface PageProps {
    aspirations: {
        data: Aspiration[];
        links: any[];
    };
    flash?: {
        message?: string;
    };
}

const statusColors: Record<string, string> = {
    pending:
        'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-500',
    in_progress:
        'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-500',
    completed:
        'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-500',
    rejected: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-500',
};

const statusLabels: Record<string, string> = {
    pending: 'Menunggu',
    in_progress: 'Diproses',
    completed: 'Selesai',
    rejected: 'Ditolak',
};

export default function Index({ aspirations, flash }: PageProps) {
    return (
        <>
            <Head title="Manajemen Aspirasi" />

            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">
                        Daftar Aspirasi & Pengaduan
                    </h1>
                </div>

                {flash?.message && (
                    <div className="rounded border border-green-200 bg-green-50 p-4 text-green-700 dark:border-green-900 dark:bg-green-950 dark:text-green-200">
                        {flash.message}
                    </div>
                )}

                <div className="overflow-hidden rounded-md border bg-card text-card-foreground">
                    <table className="w-full caption-bottom text-sm">
                        <thead className="[&_tr]:border-b">
                            <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                                    Tgl
                                </th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                                    Siswa
                                </th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                                    Kategori
                                </th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                                    Status
                                </th>
                                <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">
                                    Aksi
                                </th>
                            </tr>
                        </thead>
                        <tbody className="[&_tr:last-child]:border-0">
                            {aspirations.data.length === 0 ? (
                                <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                    <td
                                        colSpan={5}
                                        className="h-24 p-4 text-center align-middle"
                                    >
                                        Belum ada data aspirasi.
                                    </td>
                                </tr>
                            ) : (
                                aspirations.data.map((aspiration) => (
                                    <tr
                                        key={aspiration.id}
                                        className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted"
                                    >
                                        <td className="p-4 align-middle">
                                            {new Date(
                                                aspiration.created_at,
                                            ).toLocaleDateString('id-ID')}
                                        </td>
                                        <td className="p-4 align-middle">
                                            <div className="font-medium">
                                                {aspiration.student.name}
                                            </div>
                                            <div className="text-xs text-muted-foreground">
                                                {aspiration.student.nis}
                                            </div>
                                        </td>
                                        <td className="p-4 align-middle">
                                            {aspiration.category?.name || '-'}
                                        </td>
                                        <td className="p-4 align-middle">
                                            <span
                                                className={`rounded-full px-2 py-1 text-xs font-medium ${statusColors[aspiration.status]}`}
                                            >
                                                {
                                                    statusLabels[
                                                        aspiration.status
                                                    ]
                                                }
                                            </span>
                                        </td>
                                        <td className="p-4 text-right align-middle">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                asChild
                                            >
                                                <Link
                                                    href={`/admin/aspirations/${aspiration.id}`}
                                                >
                                                    Detail & Tindakan
                                                </Link>
                                            </Button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}

Index.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Aspirasi', href: '/admin/aspirations' },
    ],
};
