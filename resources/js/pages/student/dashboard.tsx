import { Head, Link, useForm } from '@inertiajs/react';
import {
    CheckCircle,
    ClipboardList,
    Clock,
    ImagePlus,
    MessageSquarePlus,
    Paperclip,
} from 'lucide-react';
import { useId, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface PageProps {
    stats: {
        total_aspirations: number;
        pending_aspirations: number;
        completed_aspirations: number;
    };
    categories: {
        id: number;
        name: string;
    }[];
}

export default function Dashboard({ stats, categories }: PageProps) {
    const [addOpen, setAddOpen] = useState(false);
    const fileInputId = useId();
    const { data, setData, post, processing, errors, reset } = useForm({
        category_id: '',
        description: '',
        photo: null as File | null,
    });

    const cards = [
        {
            title: 'Total Aspirasi',
            value: stats.total_aspirations,
            icon: ClipboardList,
            description: 'Semua aspirasi yang pernah Anda kirim',
            color: 'text-blue-500',
            bg: 'bg-blue-500/10',
        },
        {
            title: 'Aspirasi Selesai',
            value: stats.completed_aspirations,
            icon: CheckCircle,
            description: 'Sudah ditindaklanjuti oleh admin',
            color: 'text-green-500',
            bg: 'bg-green-500/10',
        },
        {
            title: 'Menunggu Diproses',
            value: stats.pending_aspirations,
            icon: Clock,
            description: 'Masih menunggu penanganan',
            color: 'text-yellow-500',
            bg: 'bg-yellow-500/10',
        },
    ];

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
            <Head title="Dashboard Siswa" />

            <div className="flex flex-1 flex-col gap-6 p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Dashboard Siswa
                        </h1>
                        <p className="text-muted-foreground">
                            Pantau status aspirasi dan ajukan laporan sarana
                            sekolah dari satu tempat.
                        </p>
                    </div>
                    <Button onClick={() => setAddOpen(true)}>
                        Ajukan Aspirasi
                    </Button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {cards.map((card) => {
                        const Icon = card.icon;

                        return (
                            <Card key={card.title}>
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-sm font-medium text-muted-foreground">
                                        {card.title}
                                    </CardTitle>
                                    <div
                                        className={`rounded-lg p-2 ${card.bg}`}
                                    >
                                        <Icon
                                            className={`h-4 w-4 ${card.color}`}
                                        />
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-3xl font-bold">
                                        {card.value}
                                    </div>
                                    <p className="mt-1 text-xs text-muted-foreground">
                                        {card.description}
                                    </p>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">
                                Aksi Cepat
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-2">
                            <button
                                type="button"
                                onClick={() => setAddOpen(true)}
                                className="flex items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm font-medium transition-colors hover:bg-muted"
                            >
                                <MessageSquarePlus className="h-4 w-4 text-muted-foreground" />
                                Ajukan Aspirasi Baru
                            </button>
                            <Link
                                href="/siswa/aspirations"
                                className="flex items-center gap-3 rounded-lg border px-4 py-3 text-sm font-medium transition-colors hover:bg-muted"
                            >
                                <ClipboardList className="h-4 w-4 text-muted-foreground" />
                                Lihat Histori Aspirasi Saya
                            </Link>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">
                                Status Ringkasan
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-3">
                            {[
                                {
                                    label: 'Selesai',
                                    value: stats.completed_aspirations,
                                    color: 'bg-green-500',
                                },
                                {
                                    label: 'Menunggu',
                                    value: stats.pending_aspirations,
                                    color: 'bg-yellow-500',
                                },
                                {
                                    label: 'Lainnya',
                                    value: Math.max(
                                        0,
                                        stats.total_aspirations -
                                            stats.completed_aspirations -
                                            stats.pending_aspirations,
                                    ),
                                    color: 'bg-blue-500',
                                },
                            ].map((item) => {
                                const total = stats.total_aspirations || 1;
                                const pct = Math.round(
                                    (item.value / total) * 100,
                                );

                                return (
                                    <div key={item.label}>
                                        <div className="mb-1 flex justify-between text-xs">
                                            <span className="text-muted-foreground">
                                                {item.label}
                                            </span>
                                            <span className="font-medium">
                                                {item.value} ({pct}%)
                                            </span>
                                        </div>
                                        <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                                            <div
                                                className={`h-2 rounded-full ${item.color}`}
                                                style={{ width: `${pct}%` }}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-base">
                            Informasi Layanan
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-4 text-sm text-muted-foreground lg:grid-cols-3">
                        <div className="rounded-lg border p-4">
                            Gunakan form aspirasi untuk melaporkan kerusakan
                            fasilitas, kebutuhan sarana, atau kendala
                            infrastruktur di sekolah.
                        </div>
                        <div className="rounded-lg border p-4">
                            Tambahkan deskripsi yang jelas dan lampiran foto
                            jika diperlukan agar admin lebih mudah memverifikasi
                            laporan Anda.
                        </div>
                        <div className="rounded-lg border p-4">
                            Pantau progres penanganan melalui histori aspirasi
                            untuk melihat status, pembaruan, dan umpan balik
                            dari admin.
                        </div>
                    </CardContent>
                </Card>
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

Dashboard.layout = {
    breadcrumbs: [{ title: 'Dashboard', href: '/siswa/dashboard' }],
};
