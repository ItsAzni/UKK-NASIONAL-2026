import { Head, Link, useForm } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { useState } from 'react';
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

interface Student {
    id: number;
    nis: string;
    name: string;
    class: string;
    created_at: string;
}

interface PageProps {
    students: {
        data: Student[];
        links: any[];
    };
    flash?: {
        message?: string;
    };
}

export default function Index({ students, flash }: PageProps) {
    const [addOpen, setAddOpen] = useState(false);
    const [editTarget, setEditTarget] = useState<Student | null>(null);
    const addForm = useForm({
        nis: '',
        name: '',
        class: '',
    });
    const editForm = useForm({
        nis: '',
        name: '',
        class: '',
    });

    function handleAdd(e: React.FormEvent) {
        e.preventDefault();

        addForm.post('/admin/students', {
            onSuccess: () => {
                setAddOpen(false);
                addForm.reset();
            },
        });
    }

    function openEdit(student: Student) {
        setEditTarget(student);
        editForm.setData({
            nis: student.nis,
            name: student.name,
            class: student.class,
        });
    }

    function handleEdit(e: React.FormEvent) {
        e.preventDefault();

        if (!editTarget) {
            return;
        }

        editForm.put(`/admin/students/${editTarget.id}`, {
            onSuccess: () => {
                setEditTarget(null);
                editForm.reset();
            },
        });
    }

    return (
        <>
            <Head title="Manajemen Siswa" />

            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Data Siswa</h1>
                    <Button onClick={() => setAddOpen(true)}>
                        <Plus className="mr-2 h-4 w-4" />
                        Tambah Siswa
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
                                    NIS
                                </th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                                    Nama
                                </th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                                    Kelas
                                </th>
                                <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">
                                    Aksi
                                </th>
                            </tr>
                        </thead>
                        <tbody className="[&_tr:last-child]:border-0">
                            {students.data.length === 0 ? (
                                <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                    <td
                                        colSpan={4}
                                        className="h-24 p-4 text-center align-middle"
                                    >
                                        Belum ada data siswa.
                                    </td>
                                </tr>
                            ) : (
                                students.data.map((student) => (
                                    <tr
                                        key={student.id}
                                        className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted"
                                    >
                                        <td className="p-4 align-middle font-medium">
                                            {student.nis}
                                        </td>
                                        <td className="p-4 align-middle">
                                            {student.name}
                                        </td>
                                        <td className="p-4 align-middle">
                                            {student.class}
                                        </td>
                                        <td className="p-4 text-right align-middle">
                                            <div className="flex justify-end gap-2">
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() =>
                                                        openEdit(student)
                                                    }
                                                >
                                                    Edit
                                                </Button>
                                                <Button
                                                    variant="destructive"
                                                    size="sm"
                                                    asChild
                                                >
                                                    <Link
                                                        href={`/admin/students/${student.id}`}
                                                        method="delete"
                                                        as="button"
                                                    >
                                                        Hapus
                                                    </Link>
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination placeholder */}
                <div className="mt-4 flex justify-end">
                    {/* Render standard pagination if needed */}
                </div>
            </div>

            <Dialog open={addOpen} onOpenChange={setAddOpen}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Tambah Siswa</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleAdd}>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="add-nis">NIS</Label>
                                <Input
                                    id="add-nis"
                                    value={addForm.data.nis}
                                    onChange={(e) =>
                                        addForm.setData('nis', e.target.value)
                                    }
                                    placeholder="Masukkan NIS siswa"
                                    autoFocus
                                />
                                {addForm.errors.nis && (
                                    <p className="text-sm text-destructive">
                                        {addForm.errors.nis}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="add-name">Nama Lengkap</Label>
                                <Input
                                    id="add-name"
                                    value={addForm.data.name}
                                    onChange={(e) =>
                                        addForm.setData('name', e.target.value)
                                    }
                                    placeholder="Masukkan nama lengkap"
                                />
                                {addForm.errors.name && (
                                    <p className="text-sm text-destructive">
                                        {addForm.errors.name}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="add-class">Kelas</Label>
                                <Input
                                    id="add-class"
                                    value={addForm.data.class}
                                    onChange={(e) =>
                                        addForm.setData('class', e.target.value)
                                    }
                                    placeholder="Contoh: XII RPL 1"
                                />
                                {addForm.errors.class && (
                                    <p className="text-sm text-destructive">
                                        {addForm.errors.class}
                                    </p>
                                )}
                            </div>
                        </div>

                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setAddOpen(false)}
                            >
                                Batal
                            </Button>
                            <Button type="submit" disabled={addForm.processing}>
                                {addForm.processing ? 'Menyimpan...' : 'Simpan'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            <Dialog
                open={!!editTarget}
                onOpenChange={(open) => !open && setEditTarget(null)}
            >
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Edit Siswa</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleEdit}>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="edit-nis">NIS</Label>
                                <Input
                                    id="edit-nis"
                                    value={editForm.data.nis}
                                    onChange={(e) =>
                                        editForm.setData('nis', e.target.value)
                                    }
                                    placeholder="Masukkan NIS siswa"
                                    autoFocus
                                />
                                {editForm.errors.nis && (
                                    <p className="text-sm text-destructive">
                                        {editForm.errors.nis}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="edit-name">Nama Lengkap</Label>
                                <Input
                                    id="edit-name"
                                    value={editForm.data.name}
                                    onChange={(e) =>
                                        editForm.setData('name', e.target.value)
                                    }
                                    placeholder="Masukkan nama lengkap"
                                />
                                {editForm.errors.name && (
                                    <p className="text-sm text-destructive">
                                        {editForm.errors.name}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="edit-class">Kelas</Label>
                                <Input
                                    id="edit-class"
                                    value={editForm.data.class}
                                    onChange={(e) =>
                                        editForm.setData(
                                            'class',
                                            e.target.value,
                                        )
                                    }
                                    placeholder="Contoh: XII RPL 1"
                                />
                                {editForm.errors.class && (
                                    <p className="text-sm text-destructive">
                                        {editForm.errors.class}
                                    </p>
                                )}
                            </div>
                        </div>

                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setEditTarget(null)}
                            >
                                Batal
                            </Button>
                            <Button
                                type="submit"
                                disabled={editForm.processing}
                            >
                                {editForm.processing
                                    ? 'Menyimpan...'
                                    : 'Perbarui'}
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
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Siswa', href: '/admin/students' },
    ],
};
