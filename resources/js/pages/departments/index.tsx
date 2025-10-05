import { ConfirmDialog } from '@/components/confirm-dialog';
import { DataTable } from '@/components/custom-data-table';
import { Icon } from '@/components/icon';
import { AppPagination } from '@/components/Pagination';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import UserAvatar from '@/components/user-avatar';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { ListFilter, Search } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import CreateDepartmentModal from './create-department';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Departments',
        href: '/departments',
    },
];

const Index = () => {
    const { departments, auth }: any = usePage().props;
    const [openNewDeptForm, setOpenNewDeptForm] = useState(false);
    const [openDeleteDialog, setOpenDeleteDialog] = useState<boolean>(false);
    const [deleteItem, setDeleteItem] = useState(0);
    const [search, setSearch] = useState('');

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearch(e.target.value);
        router.get(
            '/departments',
            { search: e.target.value },
            {
                preserveState: true,
                replace: true,
            },
        );
    };

    const handleDeleteDepartment = (id: number) => {
        setDeleteItem(id);
        setOpenDeleteDialog(true);
    };

    const deleteRequest = () => {
        router.delete(`/departments/${deleteItem}`, {
            onSuccess: () => {
                toast.success('The department was deleted.');
                setDeleteItem(0);
                setOpenDeleteDialog(false);
            },
            onError: () => {
                toast.error('Failed to delete department.');
            },
        });
    };

    const columns: any = [
        { key: 'checkbox', header: <Checkbox />, render: (row: any) => <Checkbox checked={row.selected} /> },
        { key: 'name', header: 'Department Name', render: (row: any) => row.name },
        {
            key: 'head',
            header: 'Head of Department',
            render: (row: any) => (
                <div className="flex items-center gap-2">
                    {row.head && <UserAvatar name={row.head?.name} email={row.head?.email} />}{' '}
                    <div className="flex flex-col">
                        <span className="font-semibold">{row.head?.name}</span>
                        <span className="text-sm text-gray-500">{row.head?.email}</span>
                    </div>
                </div>
            ),
        },
        { key: 'members_count', header: 'Number of Members', render: (row: any) => row.members_count },
        {
            key: 'actions',
            header: '',
            render: (row: any) => (
                <div className="flex justify-end gap-4">
                    <Button size={'sm'} variant="destructive" onClick={() => handleDeleteDepartment(row.id)}>
                        Delete
                    </Button>
                    <Link href={route('departments.show', row.id)}>
                        <Button size={'sm'} variant="outline">
                            Manage
                        </Button>
                    </Link>
                </div>
            ),
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manage Departments" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="my-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-semibold text-gray-800 dark:text-gray-100">Manage Departments</h1>
                            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Manage your organization's departments here.</p>
                        </div>
                        <div>
                            <Button onClick={() => setOpenNewDeptForm(true)}>Add New Department</Button>
                        </div>
                    </div>
                </div>
                <div className="rounded-lg border p-4">
                    <div className="flex items-center justify-end p-4">
                        <div className="flex gap-2">
                            <div className="relative w-full max-w-sm">
                                <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-500" />
                                <Input placeholder="Search departments" value={search} onChange={handleSearch} className="pl-9" />
                            </div>
                            <Button variant="outline">
                                <Icon iconNode={ListFilter} />
                                Filter
                            </Button>
                        </div>
                    </div>
                    <DataTable rowKey={(row: any) => row.id} columns={columns} data={departments.data || departments} />

                    {/* Add Pagination */}
                    {departments.data && (
                        <div className="mt-4 flex items-center justify-between">
                            <div className="text-sm text-gray-600">
                                Showing {departments.from} to {departments.to} of {departments.total} results
                            </div>
                            <div className="flex space-x-2">
                                <AppPagination links={departments.links} />
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <CreateDepartmentModal openNewDeptForm={openNewDeptForm} setOpenNewDeptForm={setOpenNewDeptForm} />

            <ConfirmDialog
                isOpen={openDeleteDialog}
                onClose={() => setOpenDeleteDialog(false)}
                onConfirm={deleteRequest}
                title="Are you sure you want to delete this department?"
                description="The department will be removed from active use, but you'll have the option to restore it."
            />
        </AppLayout>
    );
};

export default Index;
