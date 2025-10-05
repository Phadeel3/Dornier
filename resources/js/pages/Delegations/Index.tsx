import { ConfirmDialog } from '@/components/confirm-dialog';
import { DataTable } from '@/components/custom-data-table';
import { Icon } from '@/components/icon';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import UserAvatar from '@/components/user-avatar';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { Head, router, usePage } from '@inertiajs/react';
import { ListFilter, Search } from 'lucide-react';
import { useState } from 'react';
import CreateDelegationModal from './create-delegation-modal';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Delegations',
        href: '/delegations',
    },
];

const Index = () => {
    const { delegations, users }: any = usePage().props;
    const [isCreateOpen, setIsCreateOpen] = useState<boolean>(false);

    const [confirmOpen, setConfirmOpen] = useState<boolean>(false);
    const [delegationId, setDelegationId] = useState<number | null>(null);

    const handleRevokeClick = (id: number) => {
        setDelegationId(id);
        setConfirmOpen(true);
    };

    const handleConfirmRevoke = () => {
        if (delegationId) {
            router.delete(route('delegations.destroy', delegationId));
        }
    };

    const columns: any = [
        {
            key: 'delegate',
            header: 'Delegate',
            render: (row: any) => (
                <div className="flex items-center gap-2">
                    {row.delegate && <UserAvatar name={row.delegate?.name} email={row.delegate?.email} />}
                    <div className="flex flex-col">
                        <span className="font-semibold">{row.delegate?.name}</span>
                        <span className="text-sm text-gray-500">{row.delegate?.email}</span>
                    </div>
                </div>
            ),
        },
        {
            key: 'starts_at',
            header: 'Starts',
            render: (row: any) => (row.starts_at ? new Date(row.starts_at).toLocaleString() : '—'),
        },
        {
            key: 'ends_at',
            header: 'Ends',
            render: (row: any) => (row.ends_at ? new Date(row.ends_at).toLocaleString() : '—'),
        },
        {
            key: 'active',
            header: 'Status',
            render: (row: any) =>
                row.active ? (
                    <span className="rounded bg-green-100 px-2 py-1 text-xs text-green-800">Active</span>
                ) : (
                    <span className="rounded bg-gray-200 px-2 py-1 text-xs text-gray-600">Inactive</span>
                ),
        },
        {
            key: 'actions',
            header: '',
            render: (row: any) => (
                <div className="flex justify-end gap-4">
                    <Button size="sm" variant="destructive" onClick={() => handleRevokeClick(row.id)}>
                        Revoke
                    </Button>
                </div>
            ),
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manage Delegations" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="my-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-semibold text-gray-800 dark:text-gray-100">Manage Delegations</h1>
                            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">View, create, and revoke your delegations.</p>
                        </div>
                        <div>
                            <Button onClick={() => setIsCreateOpen(true)}>Add New Delegation</Button>
                        </div>
                    </div>
                </div>
                <div className="rounded-lg border p-4">
                    <div className="flex items-center justify-end p-4">
                        <div className="flex gap-2">
                            <div className="relative w-full max-w-sm">
                                <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-500" />
                                <Input placeholder="Search delegations..." className="pl-9" />
                            </div>
                            <Button variant="outline">
                                <Icon iconNode={ListFilter} />
                                Filter
                            </Button>
                        </div>
                    </div>
                    <DataTable rowKey={(row: any) => row.id} columns={columns} data={delegations} />
                </div>
            </div>
            <CreateDelegationModal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} />
            <ConfirmDialog
                isOpen={confirmOpen}
                onClose={() => setConfirmOpen(false)}
                onConfirm={handleConfirmRevoke}
                title="Revoke Delegation"
                description="Revoking this delegation will immediately remove this user's ability to act on your behalf. Are you sure you want to proceed?"
            />
        </AppLayout>
    );
};

export default Index;
