import { Head, Link, useForm } from '@inertiajs/react';
import { ImagePlus, Paperclip } from 'lucide-react';
import { useId, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface Aspiration {
    id: number;
    description: string;
    status: 'pending' | 'in_progress' | 'completed' | 'rejected';
    created_at: string;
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
    categories: {
        id: number;
        name: string;
    }[];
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

export default function Index({ aspirations, categories, flash }: PageProps) {
    const [addOpen, setAddOpen] = useState(false);
    const fileInputId = useId();
    const { data, setData, post, processing, errors, reset } = useForm({
        category_id: '',
        description: '',
        photo: null as File | null,
    });

    function submitAspiration(e: React.FormEvent) {
        e.preventDefault();

        post('/siswa/aspirations', {
            forceFormData: true,
            onSuccess: () => {
                setAddOpen(false);
                reset();
            },
        });
    }

    return (
        <>
            <Head title="Histori Aspirasi" />

            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">
                        Histori Aspirasi Saya
                    </h1>
                    <Button onClick={() => setAddOpen(true)}>
                        Ajukan Aspirasi Baru
                    </Button>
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
                                    Tanggal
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
                                        colSpan={4}
                                        className="h-24 p-4 text-center align-middle"
                                    >
                                        Anda belum pernah mengajukan aspirasi.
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
                                                    href={`/siswa/aspirations/${aspiration.id}`}
                                                >
                                                    Lihat Detail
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

            <Dialog open={addOpen} onOpenChange={setAddOpen}>
                <DialogContent className="sm:max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>Ajukan Aspirasi Baru</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={submitAspiration} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="category_id">Kategori</Label>
                            <select
                                id="category_id"
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                                value={data.category_id}
                                onChange={(e) =>
                                    setData('category_id', e.target.value)
                                }
                            >
                                <option value="" disabled>
                                    Pilih Kategori
                                </option>
                                {categories.map((category) => (
                                    <option
                                        key={category.id}
                                        value={category.id}
                                    >
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                            {errors.category_id && (
                                <p className="text-sm font-medium text-destructive">
                                    {errors.category_id}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">
                                Penjelasan / Deskripsi Aspirasi
                            </Label>
                            <textarea
                                id="description"
                                rows={5}
                                className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                                value={data.description}
                                onChange={(e) =>
                                    setData('description', e.target.value)
                                }
                                placeholder="Jelaskan aspirasi atau masalah yang kamu temui secara detail..."
                            />
                            {errors.description && (
                                <p className="text-sm font-medium text-destructive">
                                    {errors.description}
                                </p>
                            )}
                        </div>

                        <div className="space-y-3">
                            <div className="space-y-1">
                                <Label htmlFor={fileInputId}>
                                    Foto Pendukung (Opsional)
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                    Tambahkan foto untuk memperjelas kondisi
                                    sarana. Format JPG, PNG, atau WEBP maksimal
                                    2 MB.
                                </p>
                            </div>

                            <label
                                htmlFor={fileInputId}
                                className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-muted/30 px-6 py-8 text-center transition-colors hover:bg-muted"
                            >
                                <div className="rounded-full bg-primary/10 p-3 text-primary">
                                    <ImagePlus className="h-5 w-5" />
                                </div>
                                <div className="space-y-1">
                                    <p className="text-sm font-medium">
                                        {data.photo
                                            ? 'Ganti foto pendukung'
                                            : 'Klik untuk pilih foto'}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        {data.photo
                                            ? data.photo.name
                                            : 'Belum ada file dipilih'}
                                    </p>
                                </div>
                            </label>

                            <Input
                                id={fileInputId}
                                type="file"
                                className="hidden"
                                accept="image/png,image/jpeg,image/jpg,image/webp"
                                onChange={(e) =>
                                    setData(
                                        'photo',
                                        e.currentTarget.files?.[0] ?? null,
                                    )
                                }
                            />

                            {data.photo && (
                                <div className="flex items-center justify-between rounded-lg border px-3 py-2">
                                    <div className="flex items-center gap-2 text-sm">
                                        <Paperclip className="h-4 w-4 text-muted-foreground" />
                                        <span className="truncate">
                                            {data.photo.name}
                                        </span>
                                    </div>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => setData('photo', null)}
                                    >
                                        Hapus
                                    </Button>
                                </div>
                            )}

                            {errors.photo && (
                                <p className="text-sm font-medium text-destructive">
                                    {errors.photo}
                                </p>
                            )}
                        </div>

                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setAddOpen(false)}
                            >
                                Batal
                            </Button>
                            <Button type="submit" disabled={processing}>
                                {processing ? 'Mengirim...' : 'Kirim Aspirasi'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}

Index.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/siswa/dashboard' },
        { title: 'Aspirasi Saya', href: '/siswa/aspirations' },
    ],
};
