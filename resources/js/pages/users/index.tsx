import { ConfirmDialog } from '@/components/confirm-dialog';
import { DataTable } from '@/components/custom-data-table';
import { Icon } from '@/components/icon';
import { AppPagination } from '@/components/Pagination';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { useInitials } from '@/hooks/use-initials';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, router, usePage } from '@inertiajs/react';
import Avvvatars from 'avvvatars-react';
import { ListFilter, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import EditUser from './EditUser';
import NewUser from './NewUser';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

const index = () => {
    const { users, auth }: any = usePage().props;
    const [openNewUserForm, setOpenNewUserForm] = useState<boolean>(false);
    const [openEditUserForm, setOpenEditUserForm] = useState<boolean>(false);
    const [editUserId, setEditUserId] = useState<number | null>(null);
    const [openDeleteDialog, setOpenDeleteDialog] = useState<boolean>(false);
    const [deleteItem, setDeleteItem] = useState(0);
    const getInitials = useInitials();

    const [search, setSearch] = useState('');

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearch(e.target.value);

        router.get(
            '/users',
            { search: e.target.value },
            {
                preserveState: true,
                replace: true,
            },
        );
    };

    const handleEditUser = (userId: number) => {
        setEditUserId(userId);
        setOpenEditUserForm(true);
    };

    const handleDeleteUser = (Id: number) => {
        setDeleteItem(Id);
        setOpenDeleteDialog(true);
    };

    const deleteRequest = () => {
        router.delete(`/users/${deleteItem}`, {
            onSuccess: () => {
                toast.success('The user was deleted.');
                setDeleteItem(0);
                setOpenDeleteDialog(false);
            },
        });
    };

    const columns = useMemo(
        () => [
            {
                key: 'select',
                header: <Checkbox />,
                render: () => <Checkbox />,
            },
            {
                key: 'name',
                header: 'Name',
                render: (row: any) => (
                    <div className="flex items-center gap-3">
                        <Avvvatars value={row.email} displayValue={getInitials(row.name)} />
                        <span className="text font-medium">{row.name}</span>
                    </div>
                ),
            },
            {
                key: 'employee_code',
                header: 'Employee Code',
                render: (row: any) => row.employee_code,
            },
            {
                key: 'email',
                header: 'Email',
                render: (row: any) => row.email,
            },
            {
                key: 'department',
                header: 'Department',
                render: (row: any) => row.department?.name,
            },
            {
                key: 'actions',
                header: '',
                render: (row: any) => (
                    <div className="flex justify-end gap-2">
                        <Button variant="link" onClick={() => handleEditUser(row.id)}>
                            Edit
                        </Button>
                        {auth.user.id !== row.id && (
                            <Button variant="link" className="text-destructive" onClick={() => handleDeleteUser(row.id)}>
                                Delete
                            </Button>
                        )}
                    </div>
                ),
            },
        ],
        [auth.user.id],
    );

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manage Users" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="my-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-semibold text-gray-800 dark:text-gray-100">Manage Team</h1>
                            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                                Here's your dashboard for today — let's keep things flying smoothly.
                            </p>
                        </div>
                        <div>
                            <Button onClick={() => setOpenNewUserForm(true)}>Add new User</Button>
                        </div>
                    </div>
                </div>
                <div className="rounded-lg border p-4">
                    <div className="flex items-center justify-end p-4">
                        <div className="flex gap-2">
                            <div className="relative w-full max-w-sm">
                                <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-500" />
                                <Input placeholder="Search" value={search} onChange={handleSearch} className="pl-9" />
                            </div>
                            <Button variant="outline">
                                <Icon iconNode={ListFilter} />
                                Filter
                            </Button>
                        </div>
                    </div>
                    <DataTable rowKey={(row: any) => row.id} columns={columns} data={users.data} />
                    <div className="mt-4 flex items-center justify-between">
                        <div className="text-sm text-gray-600">
                            Showing {users.from} to {users.to} of {users.total} results
                        </div>
                        <div className="flex space-x-2">
                            <AppPagination links={users.links} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Modals */}
            <NewUser isOpen={openNewUserForm} openForm={(open: boolean) => setOpenNewUserForm(open)} />
            <EditUser isOpen={openEditUserForm} userId={editUserId} openForm={(open: boolean) => setOpenEditUserForm(open)} />
            <ConfirmDialog
                isOpen={openDeleteDialog}
                onClose={() => setOpenDeleteDialog(false)}
                onConfirm={deleteRequest}
                title="Are you sure you want to delete this user?"
                description="The account will be removed from active use, but you'll have the option to restore it."
            />
        </AppLayout>
    );
};

export default index;