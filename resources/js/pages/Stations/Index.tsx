import { DataTable } from '@/components/custom-data-table';
import { Icon } from '@/components/icon';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import UserAvatar from '@/components/user-avatar';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { ListFilter, Search } from 'lucide-react';
import { useState } from 'react';
import NewStation from './NewStation';

const breadcrumbs: BreadcrumbItem[] = [{ title: 'Stations', href: '/stations' }];

const Index = () => {
    const { stations }: any = usePage().props;

    const [openNewForm, setOpenNewForm] = useState(false);
    const [editingStationId, setEditingStationId] = useState<number | null>(null);

    const columns: any = [
        { key: 'checkbox', header: <Checkbox />, render: (row: any) => <Checkbox checked={row.selected} /> },
        {
            key: 'name',
            header: 'Station Name',
            render: (row: any) => (
                <div className="flex items-center gap-2">
                    <span>{row.name}</span>
                    {row.is_head_office === 1 && (
                        <Badge variant="default" className="bg-blue-600 text-white">
                            Head Office
                        </Badge>
                    )}
                </div>
            ),
        },
        {
            key: 'parent',
            header: 'Parent Station',
            render: (row: any) => (row.parent ? row.parent.name : '-'),
        },
        {
            key: 'manager',
            header: 'Manager',
            render: (row: any) =>
                row.resolved_manager ? (
                    <div className="flex items-center gap-2">
                        <UserAvatar name={row.resolved_manager?.name} email={row.resolved_manager?.email} />
                        <div className="flex flex-col">
                            <span className="font-semibold">{row.resolved_manager?.name}</span>
                            <span className="text-sm text-gray-500">{row.resolved_manager?.email}</span>
                        </div>
                    </div>
                ) : (
                    <span className="text-gray-400">No manager</span>
                ),
        },
        { key: 'sub_stations_count', header: 'Sub Stations', render: (row: any) => row.sub_stations_count },
        {
            key: 'actions',
            header: '',
            render: (row: any) => (
                <div className="flex justify-end gap-4">
                    {/* <Button size="sm" variant="destructive">
                        Delete
                    </Button> */}
                    <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                            setEditingStationId(row.id);
                            setOpenNewForm(true);
                        }}
                    >
                        Edit
                    </Button>
                </div>
            ),
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manage Stations" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="my-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-semibold text-gray-800 dark:text-gray-100">Manage Stations</h1>
                        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Manage your organization's stations here.</p>
                    </div>
                    <Button onClick={() => setOpenNewForm(true)}>Add New Station</Button>
                </div>

                <div className="rounded-lg border p-4">
                    <div className="flex items-center justify-end gap-2 p-4">
                        <div className="relative w-full max-w-sm">
                            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-500" />
                            <Input placeholder="Search" className="pl-9" />
                        </div>
                        <Button variant="outline">
                            <Icon iconNode={ListFilter} />
                            Filter
                        </Button>
                    </div>
                    <DataTable rowKey={(row: any) => row.id} columns={columns} data={stations} />
                </div>
            </div>
            <NewStation
                open={openNewForm}
                setOpen={(open) => {
                    setOpenNewForm(open);
                    if (!open) setEditingStationId(null);
                }}
                stationId={editingStationId}
            />
        </AppLayout>
    );
};

export default Index;
