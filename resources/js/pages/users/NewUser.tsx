import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useForm, usePage } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';
import { toast } from 'sonner';

const NewUser = ({ isOpen, openForm }: { isOpen: boolean; openForm: any }) => {
    const { departments, subUnits, roles, stations }: any = usePage().props;
    const [filteredSubUnits, setFilteredSubUnits] = useState([]);

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        employeeCode: '',
        // role: '',
        department: '',
        subUnit: '',
        station: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('users.store'), {
            preserveScroll: true,
            onSuccess: () => {
                toast.success('New member added successfully!');
                openForm(false);
                reset();
            },
        });
    };

    const handleDepartmentChange = (departmentId: string) => {
        const filtered = subUnits.filter((s: any) => s.department_id == departmentId);
        setFilteredSubUnits(filtered);
    };
    return (
        <Dialog open={isOpen} onOpenChange={(open) => openForm(open)}>
            <DialogContent className="sm:max-w-[825px]">
                <DialogHeader>
                    <DialogTitle>Add a New User</DialogTitle>
                    <DialogDescription>Provide the required user details below. Click Save to create the new account.</DialogDescription>
                </DialogHeader>
                <form onSubmit={submit}>
                    <div className="mb-3 grid gap-2">
                        <Label htmlFor="name">Name</Label>

                        <Input
                            id="name"
                            className="mt-1 block w-full"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            autoComplete="name"
                            placeholder="Full name"
                        />

                        <InputError className="" message={errors.name} />
                    </div>
                    <div className="mb-3 grid gap-2">
                        <Label htmlFor="email">Email</Label>

                        <Input
                            id="email"
                            className="mt-1 block w-full"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            autoComplete="email"
                            placeholder="Email"
                        />

                        <InputError className="" message={errors.email} />
                    </div>
                    <div className="mb-3 grid gap-2">
                        <Label htmlFor="employeeCode">Employee Code</Label>

                        <Input
                            id="employeeCode"
                            className="mt-1 block w-full"
                            value={data.employeeCode}
                            onChange={(e) => setData('employeeCode', e.target.value)}
                            autoComplete="employeeCode"
                            placeholder="Employee Code"
                        />

                        <InputError className="" message={errors.employeeCode} />
                    </div>

                    <div className="mb-3 grid gap-2">
                        <Label htmlFor="station">Station</Label>

                        <Select
                            onValueChange={(value) => {
                                setData('station', value);
                            }}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select a station" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    {stations.map((station: any) => (
                                        <SelectItem key={station.id} value={station.id.toString()}>
                                            {station.name}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                        <InputError className="" message={errors.station} />
                    </div>

                    <div className="mb-3 grid gap-2">
                        <Label htmlFor="department">Department</Label>

                        <Select
                            onValueChange={(value) => {
                                setData('department', value);
                                handleDepartmentChange(value);
                            }}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select a department" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    {departments.map((department: any) => (
                                        <SelectItem key={department.id} value={department.id.toString()}>
                                            {department.name}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>

                        <InputError className="" message={errors.department} />
                    </div>
                    <div className="mb-3 grid gap-2">
                        <Label htmlFor="subUnit">Sub Unit</Label>

                        <Select onValueChange={(value) => setData('subUnit', value)}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a sub unit" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    {filteredSubUnits.map((subUnit: any) => (
                                        <SelectItem key={subUnit.id} value={subUnit.id.toString()}>
                                            {subUnit.name}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>

                        <InputError className="" message={errors.subUnit} />
                    </div>
                    {/* <div className="mb-3 grid gap-2">
                        <Label htmlFor="role">Role</Label>

                        <Select onValueChange={(value) => setData('role', value)}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a role" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    {roles.map((role: any) => (
                                        <SelectItem key={role.id} value={role.id.toString()}>
                                            {role.name}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>

                        <InputError className="" message={errors.role} />
                    </div> */}
                    <div className="mb-3 grid gap-2">
                        <Label htmlFor="password">Password</Label>

                        <Input
                            id="new-password"
                            type="password"
                            className="mt-1 block w-full"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            autoComplete="new-password"
                            placeholder="Password"
                        />

                        <InputError className="" message={errors.password} />
                    </div>

                    <div className="mt-4 flex justify-end gap-4">
                        <Button variant="outline" disabled={processing}>
                            Cancel
                        </Button>
                        <Button disabled={processing}>{processing ? 'Saving' : 'Save'}</Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default NewUser;
