import { DataTable } from '@/components/custom-data-table';
import { Icon } from '@/components/icon';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import UserAvatar from '@/components/user-avatar';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { ListFilter, Search } from 'lucide-react';
import { useState } from 'react';
import CreateRoleDialog from './CreateRoleDialog';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Roles',
        href: '/roles',
    },
];

const index = () => {
    const { roles }: any = usePage().props;
    const [openCreate, setOpenCreate] = useState(false);
    const [search, setSearch] = useState('');
     const [selectedRole, setSelectedRole] = useState<any | null>(null);
    const columns: any = [
    { key: 'name', header: 'Role Name', render: (row: any) => row.role },
    { key: 'slug', header: '', render: (row: any) => row.slug },
    {
      key: 'user',
      header: 'Assigned User',
      render: (row: any) => (
        <div className="flex items-center gap-2">
          {row.user && <UserAvatar name={row.user?.name} email={row.user?.email} />}
          <div className="flex flex-col">
            <span className="font-semibold">{row.user?.name}</span>
            <span className="text-sm text-gray-500">{row.user?.email}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'actions',
      header: '',
      render: (row: any) => (
        <div className="flex justify-end gap-4">
          <Button size="sm" variant="outline" onClick={() => {
              setSelectedRole(row);
              setOpenCreate(true);
            }}>
            Edit
          </Button>
        </div>
      ),
    },
  ];

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    // Implement search functionality if needed
  }
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manage Roles" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="my-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-semibold text-gray-800 dark:text-gray-100">Manage Roles</h1>
                            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Manage your organization's roles here.</p>
                        </div>
                        <div>
                            <Button onClick={() => setOpenCreate(true)}>Add New Role</Button>
                        </div>
                    </div>
                </div>
                <div className="rounded-lg border p-4">
                    <div className="flex items-center justify-end p-4">
                        <div className="flex gap-2">
                            <div className="relative w-full max-w-sm">
                                <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-500" />
                                <Input placeholder="Search roles" value={search} onChange={handleSearch} className="pl-9" />
                            </div>
                            <Button variant="outline">
                                <Icon iconNode={ListFilter} />
                                Filter
                            </Button>
                        </div>
                    </div>
                    <DataTable rowKey={(row: any) => row.id} columns={columns} data={roles.data || roles} />
                        <CreateRoleDialog open={openCreate} setOpen={setOpenCreate} role={selectedRole} />

                    {/* Add Pagination */}
                    {/* {departments.data && (
                        <div className="mt-4 flex items-center justify-between">
                            <div className="text-sm text-gray-600">
                                Showing {departments.from} to {departments.to} of {departments.total} results
                            </div>
                            <div className="flex space-x-2">
                                <AppPagination links={departments.links} />
                            </div>
                        </div>
                    )} */}
                </div>
            </div>
        </AppLayout>
    );
};

export default index;
