import { Head, Link, useForm } from '@inertiajs/react';
import { ImagePlus, Paperclip } from 'lucide-react';
import { useId } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface Category {
    id: number;
    name: string;
}

export default function Create({ categories }: { categories: Category[] }) {
    const fileInputId = useId();
    const { data, setData, post, processing, errors } = useForm({
        category_id: '',
        description: '',
        photo: null as File | null,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/siswa/aspirations', {
            forceFormData: true,
        });
    };

    return (
        <>
            <Head title="Ajukan Aspirasi" />

            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Ajukan Aspirasi Baru</h1>
                    <Button variant="outline" asChild>
                        <Link href="/siswa/aspirations">Kembali</Link>
                    </Button>
                </div>

                <div className="max-w-2xl rounded-md border bg-card p-6 text-card-foreground">
                    <form onSubmit={submit} className="space-y-6">
                        <div className="space-y-2">
                            <label
                                htmlFor="category_id"
                                className="text-sm leading-none font-medium"
                            >
                                Kategori
                            </label>
                            <select
                                id="category_id"
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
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
                            <label
                                htmlFor="description"
                                className="text-sm leading-none font-medium"
                            >
                                Penjelasan / Deskripsi Aspirasi
                            </label>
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
                                <label
                                    htmlFor={fileInputId}
                                    className="text-sm leading-none font-medium"
                                >
                                    Foto Pendukung (Opsional)
                                </label>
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

                            <p className="text-sm text-muted-foreground">
                                File foto bersifat opsional dan akan tampil di
                                detail aspirasi Anda.
                            </p>
                            {errors.photo && (
                                <p className="text-sm font-medium text-destructive">
                                    {errors.photo}
                                </p>
                            )}
                        </div>

                        <div className="flex gap-2">
                            <Button type="submit" disabled={processing}>
                                Kirim Aspirasi
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}

Create.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/siswa/dashboard' },
        { title: 'Aspirasi Saya', href: '/siswa/aspirations' },
        { title: 'Ajukan Baru', href: '#' },
    ],
};
