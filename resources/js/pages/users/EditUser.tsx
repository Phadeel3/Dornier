import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { router, usePage } from '@inertiajs/react';
import { useForm } from 'laravel-precognition-react-inertia';
import { Loader2 } from 'lucide-react';
import { useEffect } from 'react';
import { toast } from 'sonner';

type EditUserProps = {
    isOpen: boolean;
    userId: number | null;
    openForm: (open: boolean) => void;
};

const EditUser = ({ isOpen, userId, openForm }: EditUserProps) => {
    const { departments, stations, subUnits }: any = usePage().props;

    const { data, setData, errors, processing, put, reset } = useForm('put', `/users/${userId}`, {
        name: '',
        email: '',
        employee_code: '',
        department_id: '',
        sub_unit_id: '',
        station_id: '',
    });

    // Fetch user data when modal opens
    useEffect(() => {
        if (isOpen && userId) {
            fetch(`/users/${userId}`)
                .then((res) => res.json())
                .then((user) => {
                    setData({
                        name: user.name || '',
                        email: user.email || '',
                        employee_code: user.employee_code || '',
                        department_id: user.department_id?.toString() || '',
                        sub_unit_id: user.sub_unit_id?.toString() || '',
                        station_id: user.station_id?.toString() || '',
                    });
                })
                .catch((error) => {
                    toast.error('Failed to load user data');
                    console.error(error);
                });
        }
    }, [isOpen, userId]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        put(`/users/${userId}`, {
            preserveScroll: true,
            onSuccess: () => {
                toast.success('User updated successfully!');
                openForm(false);
                reset();
                router.reload({ only: ['users'] });
            },
            onError: () => {
                toast.error('Failed to update user');
            },
        });
    };

    const handleClose = () => {
        openForm(false);
        reset();
    };

    // Filter sub-units based on selected department
    const filteredSubUnits = data.department_id
        ? subUnits?.filter((unit: any) => unit.department_id === parseInt(data.department_id))
        : [];

    return (
        <Dialog open={isOpen} onOpenChange={handleClose}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Edit User</DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                        {/* Name */}
                        <div className="space-y-2">
                            <Label htmlFor="name" required>
                                Full Name
                            </Label>
                            <Input
                                id="name"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                placeholder="John Doe"
                                required
                            />
                            <InputError message={errors.name} />
                        </div>

                        {/* Email */}
                        <div className="space-y-2">
                            <Label htmlFor="email" required>
                                Email Address
                            </Label>
                            <Input
                                id="email"
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                placeholder="john@example.com"
                                required
                            />
                            <InputError message={errors.email} />
                        </div>

                        {/* Employee Code */}
                        <div className="space-y-2">
                            <Label htmlFor="employee_code" required>
                                Employee Code
                            </Label>
                            <Input
                                id="employee_code"
                                value={data.employee_code}
                                onChange={(e) => setData('employee_code', e.target.value)}
                                placeholder="EMP001"
                                required
                            />
                            <InputError message={errors.employee_code} />
                        </div>

                        {/* Department */}
                        <div className="space-y-2">
                            <Label htmlFor="department" required>
                                Department
                            </Label>
                            <Select
                                value={data.department_id}
                                onValueChange={(value) => {
                                    setData('department_id', value);
                                    setData('sub_unit_id', '');
                                }}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select Department" />
                                </SelectTrigger>
                                <SelectContent>
                                    {departments?.map((dept: any) => (
                                        <SelectItem key={dept.id} value={dept.id.toString()}>
                                            {dept.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <InputError message={errors.department_id} />
                        </div>

                        {/* Sub Unit */}
                        <div className="space-y-2">
                            <Label htmlFor="sub_unit">Sub Unit</Label>
                            <Select
                                value={data.sub_unit_id}
                                onValueChange={(value) => setData('sub_unit_id', value)}
                                disabled={!data.department_id || filteredSubUnits.length === 0}
                            >
                                <SelectTrigger>
                                    <SelectValue 
                                        placeholder={
                                            !data.department_id 
                                                ? 'Select Department First' 
                                                : filteredSubUnits.length === 0 
                                                ? 'No Sub-units Available' 
                                                : 'Select Sub Unit'
                                        } 
                                    />
                                </SelectTrigger>
                                <SelectContent>
                                    {filteredSubUnits?.map((unit: any) => (
                                        <SelectItem key={unit.id} value={unit.id.toString()}>
                                            {unit.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <InputError message={errors.sub_unit_id} />
                        </div>

                        {/* Station */}
                        <div className="space-y-2">
                            <Label htmlFor="station">Station</Label>
                            <Select value={data.station_id} onValueChange={(value) => setData('station_id', value)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select Station" />
                                </SelectTrigger>
                                <SelectContent>
                                    {stations?.map((station: any) => (
                                        <SelectItem key={station.id} value={station.id.toString()}>
                                            {station.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <InputError message={errors.station_id} />
                        </div>
                    </div>

                    {/* Form Actions */}
                    <div className="flex justify-end gap-3 pt-4">
                        <Button type="button" variant="outline" onClick={handleClose} disabled={processing}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Updating...
                                </>
                            ) : (
                                'Update User'
                            )}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default EditUser;