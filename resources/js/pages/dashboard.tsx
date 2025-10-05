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
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import Avvvatars from 'avvvatars-react';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

import { ArrowRight, CheckCircle, Clock, Eye, FileText, ListFilter, Pencil, Search, Trash, XCircle } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import EditRequest from './requests/EditRequest';
import NewRequest from './requests/NewRequest';
import ViewRequest from './requests/ViewRequest';

dayjs.extend(relativeTime);

// Type definition to match what PriorityBadge expects
type Priority = 'Low' | 'Medium' | 'High';
type Status = 'draft' | 'pending' | 'approved' | 'rejected' | 'in_progress' | 'completed';

type Stat = {
    label: string;
    value: number;
};

type Request = {
    id: number;
    reference_code: string;
    type: string;
    priority: Priority;
    status: Status;
    created_at: string;
    user: {
        name: string;
        email: string;
        department?: {
            name: string;
        };
    };
};

type DashboardPageProps = {
    auth: {
        user: {
            name: string;
            email: string;
        };
    };
    requests:
        | {
              data: Request[];
          }
        | Request[];
    scope?: string;
    stats: Stat[];
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

const statConfig: Record<string, { icon: React.ElementType; color: string }> = {
    'All Requests': { icon: FileText, color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400' },
    'Approved Requests': { icon: CheckCircle, color: 'bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400' },
    'Pending Requests': { icon: Clock, color: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400' },
    'Denied Requests': { icon: XCircle, color: 'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400' },
};

export default function Dashboard() {
    const { auth, requests, scope, stats } = usePage<DashboardPageProps>().props;
    const getInitials = useInitials();
    const { user } = auth;

    // State management
    const [openRequestModal, setOpenRequestModal] = useState<boolean>(false);
    const [openViewRequestModal, setOpenViewRequestModal] = useState<boolean>(false);
    const [requestId, setRequestId] = useState<number>(0);
    const [openDeleteDialog, setOpenDeleteDialog] = useState<boolean>(false);
    const [deleteItem, setDeleteItem] = useState(0);
    const [editRequestId, setEditRequestId] = useState<number>(0);
    const [search, setSearch] = useState('');

    // Utility functions
    function formatType(type?: string) {
        if (!type) return '';
        return type.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    }

    // Event handlers
    const handleTabChange = (value: string) => {
        router.get(route('dashboard'), { scope: value }, { preserveState: true });
    };

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearch(e.target.value);
        router.get(
            '/dashboard',
            { search: e.target.value, scope: scope || '' },
            {
                preserveState: true,
                replace: true,
            },
        );
    };

    const handleViewRequest = (id: number) => {
        setRequestId(id);
        setOpenViewRequestModal(true);
    };

    const handleDeleteRequest = (id: number) => {
        setDeleteItem(id);
        setOpenDeleteDialog(true);
    };

    const deleteRequest = () => {
        router.delete(`/requests/${deleteItem}`, {
            onSuccess: () => {
                toast.success('Your request was deleted.');
                setDeleteItem(0);
                setOpenDeleteDialog(false);
            },
        });
    };

    // Table column configuration
    const columns = [
        {
            key: 'checkbox',
            header: <Checkbox />,
            render: () => <Checkbox />,
        },
        {
            key: 'reference_code',
            header: 'Request Code',
            render: (row: Request) => <span className="font-semibold">{row.reference_code}</span>,
        },
        {
            key: 'type',
            header: 'Request Type',
            render: (row: Request) => formatType(row.type),
        },
        {
            key: 'user',
            header: 'Requestor',
            render: (row: Request) => (
                <div className="flex items-center gap-3">
                    <Avvvatars value={row.user?.email} displayValue={getInitials(row.user?.name)} />
                    <span className="flex flex-col">
                        <span>{row.user?.name}</span>
                        <span className="text-muted-foreground">{row.user?.department?.name || row.user?.email}</span>
                    </span>
                </div>
            ),
        },
        {
            key: 'priority',
            header: 'Priority',
            render: (row: Request) => <PriorityBadge priority={row.priority as any} />,
        },
        {
            key: 'created_at',
            header: 'Date',
            render: (row: Request) =>
                dayjs().diff(dayjs(row.created_at), 'hour') > 24 ? dayjs(row.created_at).format('MMM DD, YYYY') : dayjs(row.created_at).fromNow(),
        },
        {
            key: 'status',
            header: 'Status',
            render: (row: Request) => <StatusBadge status={row.status} />,
        },
        {
            key: 'actions',
            header: '',
            render: (row: Request) => (
                <div className="flex justify-end gap-1">
                    {row.status === 'draft' && (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteRequest(row.id)}
                            className="text-destructive hover:text-destructive"
                        >
                            <Icon iconNode={Trash} />
                        </Button>
                    )}
                    <Button variant="ghost" size="sm" onClick={() => handleViewRequest(row.id)}>
                        <Icon iconNode={Eye} />
                    </Button>
                    {row.status === 'draft' && (
                        <Button variant="ghost" size="sm" onClick={() => setEditRequestId(row.id)}>
                            <Icon iconNode={Pencil} />
                        </Button>
                    )}
                </div>
            ),
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {/* Page Header */}
                <div className="my-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-semibold text-gray-800 dark:text-gray-100">Welcome back {user.name} 👋</h1>
                            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                                Here's your dashboard for today — let's keep things flying smoothly.
                            </p>
                        </div>
                        <div>
                            <Button variant={'default'} className="flex" onClick={() => setOpenRequestModal(true)}>
                                Create Request
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {stats.map((stat: Stat) => {
                        const { icon: StatIcon, color } = statConfig[stat.label] || {
                            icon: FileText,
                            color: 'bg-gray-100 text-gray-600 dark:bg-gray-900/20 dark:text-gray-400',
                        };

                        return (
                            <div key={stat.label} className="flex items-center rounded-lg border bg-card p-4 text-card-foreground shadow-sm">
                                <div className={`flex h-10 w-10 items-center justify-center rounded-full ${color}`}>
                                    <StatIcon className="h-5 w-5" />
                                </div>
                                <div className="ml-3">
                                    <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                                    <div className="text-2xl font-bold">{stat.value}</div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Tabs and Content */}
                <div className="relative min-h-[50vh] flex-1 overflow-hidden rounded-lg border bg-card">
                    <div className="border-b p-4">
                        <h2 className="text-lg font-semibold">Requests</h2>
                    </div>

                    <div className="flex items-center justify-between p-4">
                        <Tabs defaultValue={scope || 'own'} onValueChange={handleTabChange}>
                            <TabsList>
                                <TabsTrigger value="own">My Requests</TabsTrigger>
                                <TabsTrigger value="incoming">Incoming Requests</TabsTrigger>
                                <TabsTrigger value="approved">Approved Requests</TabsTrigger>
                                <TabsTrigger value="department">All Requests</TabsTrigger>
                            </TabsList>
                        </Tabs>

                        <div className="flex gap-2">
                            <div className="relative w-full max-w-sm">
                                <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-500" />
                                <Input placeholder="Search requests..." className="pl-9" value={search} onChange={handleSearch} />
                            </div>
                            <Button variant="outline">
                                <Icon iconNode={ListFilter} />
                                Filter
                            </Button>
                        </div>
                    </div>

                    {/* Data Table */}
                    <div className="px-4 pb-4">
                        <DataTable
                            rowKey={(row: Request) => row.id}
                            columns={columns}
                            data={Array.isArray(requests) ? requests : requests?.data || []}
                        />

                        <div className="flex w-full justify-end pt-4">
                            <Button asChild variant="link">
                                <Link href="/requests" className="flex items-center">
                                    See all requests
                                    <Icon iconNode={ArrowRight} className="ml-1 h-4 w-4" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Modals */}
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
}
