import { ConfirmDialog } from '@/components/confirm-dialog';
import { DataTable } from '@/components/custom-data-table';
import { Icon } from '@/components/icon';
import { PriorityBadge } from '@/components/priority-badge';
import StatusBadge from '@/components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useInitials } from '@/hooks/use-initials';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { Head, router, usePage } from '@inertiajs/react';
import Avvvatars from 'avvvatars-react';
import dayjs from 'dayjs';
import { Eye, ListFilter, Download, Pencil, Search, FileText, Trash } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import EditRequest from './EditRequest';
import NewRequest from './NewRequest';
import ViewRequest from './ViewRequest';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Requests',
        href: '/requests',
    },
];

const Index = () => {
    const { requests, scope, auth }: any = usePage().props;

    const getInitials = useInitials();
    const [deleteItem, setDeleteItem] = useState(0);
    const [editRequestId, setEditRequestId] = useState<number>(0);
    const [openRequestModal, setOpenRequestModal] = useState<boolean>(false);
    const [search, setSearch] = useState('');
    const [openDeleteDialog, setOpenDeleteDialog] = useState<boolean>(false);
    const [openViewRequestModal, setOpenViewRequestModal] = useState<boolean>(false);
    const [requestId, setRequestId] = useState<number>(0);

    const handleViewRequest = (Id: number) => {
        setRequestId(Id);
        setOpenViewRequestModal(true);
    };

    const handleDeleteRequest = (Id: number) => {
        setDeleteItem(Id);
        setOpenDeleteDialog(true);
    };

    const handleTabChange = (value: string) => {
        router.get(route('requests'), { scope: value }, { preserveState: true });
    };

    const deleteRequest = () => {
        router.delete(`/requests/${deleteItem}`, {
            onSuccess: () => {
                (toast.success('Your request was deleted.'), setDeleteItem(0), setOpenDeleteDialog(false));
            },
        });
    };

    function formatType(type?: string) {
        if (!type) return '';
        return type.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    }

    const columns: any = [
        {
            key: 'checkbox',
            header: <Checkbox />,
            render: () => <Checkbox />,
        },
        {
            key: 'reference_code',
            header: 'Request Code',
            render: (row: any) => <span className="font-semibold">{row.reference_code}</span>,
        },
        {
            key: 'type',
            header: 'Request Type',
            render: (row: any) => formatType(row.type),
        },
        {
            key: 'user',
            header: 'Requestor',
            render: (row: any) => (
                <div className="flex items-center gap-3">
                    <Avvvatars value={row.user.email} displayValue={getInitials(row.user.name)} />
                    <span className="flex flex-col">
                        <span>{row.user.name}</span>
                        <span className="text-muted-foreground">{row.user.email}</span>
                    </span>
                </div>
            ),
        },
        {
            key: 'priority',
            header: 'Priority',
            render: (row: any) => <PriorityBadge priority={row.priority} />,
        },
        {
            key: 'created_at',
            header: 'Date',
            render: (row: any) =>
                dayjs().diff(dayjs(row.created_at), 'hour') > 24 ? dayjs(row.created_at).format('MMM DD, YYYY') : dayjs(row.created_at).fromNow(),
        },
        {
            key: 'status',
            header: 'Status',
            render: (row: any) => <StatusBadge status={row.status} />,
        },
        // Replace the actions column in your Index.tsx file with this updated version

{
    key: 'actions',
    header: '',
    render: (row: any) => (
        <div className="flex justify-end gap-1">
            {/* PDF View Button - for all submitted requests */}
            {row.status !== 'draft' && (
                <Button 
                    variant="ghost" 
                    onClick={() => window.open(`/travel-request/${row.id}/pdf`, '_blank')}
                    title="View PDF"
                >
                    <Icon iconNode={FileText} className="text-blue-600" />
                </Button>
            )}
            
            {/* PDF Download Button - for all submitted requests */}
            {row.status !== 'draft' && (
                <Button 
                    variant="ghost" 
                    onClick={() => window.open(`/travel-request/${row.id}/pdf/download`, '_blank')}
                    title="Download PDF"
                >
                    <Icon iconNode={Download} className="text-green-600" />
                </Button>
            )}
            
            {/* Delete Button - only for drafts */}
            {row.status === 'draft' && (
                <Button variant="ghost" onClick={() => handleDeleteRequest(row.id)}>
                    <Icon iconNode={Trash} className="text-destructive" />
                </Button>
            )}
            
            {/* View Button - for all requests */}
            <Button variant="ghost" onClick={() => handleViewRequest(row.id)}>
                <Icon iconNode={Eye} />
            </Button>
            
            {/* Edit Button - only for drafts */}
            {row.status === 'draft' && (
                <Button variant="ghost" onClick={() => setEditRequestId(row.id)}>
                    <Icon iconNode={Pencil} />
                </Button>
            )}
        </div>
    ),
},

// Don't forget to add these imports at the top of your file:

    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manage Requests" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {/* Page Header */}
                <div className="my-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-semibold text-gray-800 dark:text-gray-100">Manage Requests</h1>
                            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Track and manage requests across your organization.</p>
                        </div>
                        <div>
                            <Button onClick={() => setOpenRequestModal(true)}>Create Request</Button>
                        </div>
                    </div>
                </div>

                {/* Search + Filter */}
                <div className="rounded-lg border p-4">
                    <div className="mb-4 flex items-center justify-between">
                        <Tabs defaultValue={scope} onValueChange={handleTabChange}>
                            <TabsList>
                                <TabsTrigger value="own">My Requests</TabsTrigger>
                                {auth?.user?.is_hod === true && <TabsTrigger value="department">All Requests</TabsTrigger>}
                            </TabsList>
                        </Tabs>
                        <div className="flex gap-2">
                            <div className="relative w-full max-w-sm">
                                <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-500" />
                                <Input
                                    placeholder="Search requests..."
                                    className="pl-9"
                                    // value={search}
                                    // onChange={handleSearch}
                                />
                            </div>
                            <Button variant="outline">
                                <Icon iconNode={ListFilter} />
                                Filter
                            </Button>
                        </div>
                    </div>

                    {/* Data Table */}
                    <DataTable rowKey={(row: any) => row.id} columns={columns} data={requests} />
                </div>
            </div>
            <NewRequest isOpen={openRequestModal} openForm={setOpenRequestModal} />
            <ViewRequest requestId={requestId} isOpen={openViewRequestModal} openViewRequest={setOpenViewRequestModal} />
            <EditRequest isOpen={editRequestId !== 0} requestId={editRequestId} openEditRequest={setEditRequestId} />
            <ConfirmDialog
                isOpen={openDeleteDialog}
                onClose={() => setOpenDeleteDialog(false)}
                onConfirm={deleteRequest}
                title="Are you sure you want to delete this request?"
                description="Once deleted, this request cannot be recovered. Are you sure you want to continue?"
            />
        </AppLayout>
    );
};

export default Index;
