import { DataTable } from '@/components/custom-data-table';
import { Icon } from '@/components/icon';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import UserAvatar from '@/components/user-avatar';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { ListFilter, Search } from 'lucide-react';
import { useState } from 'react';
import ChangeDepartmentHead from './change-department-head';
import CreateSubUnitDialog from './create-subunits';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Departments',
        href: '/departments',
    },
    {
        title: 'Department Details',
        href: '',
    },
];

const show = () => {
    const { department }: any = usePage().props;
    const [openChangeHeadDialog, setOpenChangeHeadDialog] = useState(false);
    const [openSubUnitDialog, setOpenSubUnitDialog] = useState(false);
    console.log(department);
    const columns: any = [
        { key: 'checkbox', header: <Checkbox />, render: (row: any) => <Checkbox checked={row.selected} /> },
        {
            key: 'head',
            header: 'Member',
            render: (row: any) => (
                <div className="flex items-center gap-3">
                    <UserAvatar name={row.name} email={row.email} />
                    <div className="flex flex-col">
                        <span className="font-semibold">{row.name}</span>
                        <span className="text-sm text-gray-500">{row.email}</span>
                    </div>
                </div>
            ),
        },
        { key: 'employee_code', header: 'Employee Code', render: (row: any) => (row.employee_code ? row.employee_code : 'N/A') },
        { key: 'sub_unit', header: 'Sub Unit', render: (row: any) => (row.sub_unit ? row.sub_unit.name : 'N/A') },
        {
            key: 'actions',
            header: '',
            render: (row: any) => (
                <div className="flex justify-end gap-4">
                    <Button size={'sm'} variant="destructive">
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
                            <h1 className="text-3xl font-semibold text-gray-800 dark:text-gray-100">Manage {department.name}</h1>
                            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Manage your organization's department here.</p>
                        </div>
                        <div className="flex gap-2">
                            <Link href={route('departments.subunits', department.id)}>
                                <Button variant="outline">Manage Sub Unit</Button>
                            </Link>
                            <Button variant="outline" onClick={() => setOpenSubUnitDialog(true)}>
                                Add New Sub Unit
                            </Button>
                            <Button onClick={() => {}}>Add Member</Button>
                        </div>
                    </div>
                </div>
                <div className="rounded-lg border p-4">
                    <div className="flex items-center justify-between p-4">
                        <div className="flex items-center">
                            <span className="font-semibold">Head of Department: </span>
                            <span className="ml-4 flex items-center gap-3">
                                <UserAvatar name={department.head?.name} email={department.head?.email} />{' '}
                                <span className="flex items-center gap-1.5">
                                    <span>{department.head?.name}</span>
                                    <span className="text-sm text-muted-foreground">{department.head?.email}</span>
                                </span>
                            </span>
                        </div>
                        <div className="flex gap-2">
                            <div className="relative w-full max-w-sm">
                                <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-500" />
                                <Input
                                    placeholder="Search"
                                    // value={search}
                                    // onChange={handleSearch}
                                    className="pl-9"
                                />
                            </div>
                            <Button variant="outline">
                                <Icon iconNode={ListFilter} />
                                Filter
                            </Button>
                            <Button variant="default" className="" onClick={() => setOpenChangeHeadDialog(true)}>
                                Change Head
                            </Button>
                        </div>
                    </div>
                    <DataTable rowKey={(row: any) => row.id} columns={columns} data={department.members} />
                    <ChangeDepartmentHead isOpen={openChangeHeadDialog} onClose={() => setOpenChangeHeadDialog(false)} />
                    <CreateSubUnitDialog
                        open={openSubUnitDialog}
                        departmentId={department.id}
                        setOpen={(open: boolean) => setOpenSubUnitDialog(open)}
                    />
                </div>
            </div>
        </AppLayout>
    );
};

export default show;
