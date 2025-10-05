import { ConfirmDialog } from '@/components/confirm-dialog';
import { DataTable } from '@/components/custom-data-table';
import { Icon } from '@/components/icon';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import UserAvatar from '@/components/user-avatar';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { Head, router, usePage } from '@inertiajs/react';
import { ListFilter, Search } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import ChangeSubUnitHeadDialog from './change-sub-unit-head';
import CreateSubUnitDialog from './create-subunits';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Departments',
        href: '/departments',
    },
    {
        title: 'Sub Units',
        href: '/departments',
    },
];

const SubUnits = () => {
    const { subUnits, department }: any = usePage().props;
    const [openSubUnitDialog, setOpenSubUnitDialog] = useState(false);
    const [search, setSearch] = useState('');
    const [openDeleteDialog, setOpenDeleteDialog] = useState<boolean>(false);
    const [deleteItem, setDeleteItem] = useState(0);
    const [openHeadDialog, setOpenHeadDialog] = useState(false);
    const [selectedSubUnit, setSelectedSubUnit] = useState<any>(null);

    const deleteRequest = () => {
        router.delete(`/subunits/${deleteItem}`, {
            onSuccess: () => {
                toast.success('The Sub unit was deleted.');
                setDeleteItem(0);
                setOpenDeleteDialog(false);
            },
            onError: () => {
                toast.error('Failed to delete sub unit.');
            },
        });
    };

    const handleOpenDialog = (subUnit: any) => {
        setSelectedSubUnit(subUnit);
        setOpenHeadDialog(true);
    };

    const handleDeleteSubUnit = (id: number) => {
        setDeleteItem(id);
        setOpenDeleteDialog(true);
    };

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearch(e.target.value);
        // router.get(
        //     '/departments',
        //     { search: e.target.value },
        //     {
        //         preserveState: true,
        //         replace: true,
        //     },
        // );
    };

    const columns: any = [
        {
            key: 'checkbox',
            header: <Checkbox />,
            render: (row: any) => <Checkbox checked={row.selected} />,
        },
        {
            key: 'name',
            header: 'Sub Unit Name',
            render: (row: any) => row.name,
        },
        {
            key: 'department',
            header: 'Department',
            render: (row: any) => row.department?.name ?? '-',
        },
        {
            key: 'head',
            header: 'Head of Sub Unit',
            render: (row: any) =>
                row.head ? (
                    <div className="flex items-center gap-2">
                        <UserAvatar name={row.head?.name} email={row.head?.email} />
                        <div className="flex flex-col">
                            <span className="font-semibold">{row.head?.name}</span>
                            <span className="text-sm text-gray-500">{row.head?.email}</span>
                        </div>
                    </div>
                ) : (
                    <span className="text-gray-400 italic">Not assigned</span>
                ),
        },
        {
            key: 'actions',
            header: '',
            render: (row: any) => (
                <div className="flex justify-end gap-4">
                    <Button size="sm" variant="destructive" onClick={() => handleDeleteSubUnit(row.id)}>
                        Delete
                    </Button>

                    <Button size="sm" variant="outline" onClick={() => handleOpenDialog(row)}>
                        Change sub unit head
                    </Button>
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
                            <h1 className="text-3xl font-semibold text-gray-800 dark:text-gray-100">Manage Sub Units</h1>
                            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Manage your organization's sub units here.</p>
                        </div>
                        <div>
                            <Button onClick={() => setOpenSubUnitDialog(true)}>Add New Sub Unit</Button>
                        </div>
                    </div>
                </div>
                <div className="rounded-lg border p-4">
                    <div className="flex items-center justify-end p-4">
                        <div className="flex gap-2">
                            <div className="relative w-full max-w-sm">
                                <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-500" />
                                <Input placeholder="Search sub units" value={search} onChange={handleSearch} className="pl-9" />
                            </div>
                            <Button variant="outline">
                                <Icon iconNode={ListFilter} />
                                Filter
                            </Button>
                        </div>
                    </div>
                    <DataTable rowKey={(row: any) => row.id} columns={columns} data={subUnits} />
                </div>
            </div>
            <CreateSubUnitDialog open={openSubUnitDialog} departmentId={department.id} setOpen={(open: boolean) => setOpenSubUnitDialog(open)} />
            <ChangeSubUnitHeadDialog open={openHeadDialog} setOpen={setOpenHeadDialog} subUnit={selectedSubUnit} />
            <ConfirmDialog
                isOpen={openDeleteDialog}
                onClose={() => setOpenDeleteDialog(false)}
                onConfirm={deleteRequest}
                title="Are you sure you want to delete this sub unit?"
                description="The sub unit will be removed from active use, but you'll have the option to restore it."
            />
        </AppLayout>
    );
};

export default SubUnits;
