import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useForm, usePage } from '@inertiajs/react';
import { Dialog } from '@radix-ui/react-dialog';
import { toast } from 'sonner';

export type DialogProps = {
    isOpen: boolean;
    onClose: () => void;
};

const ChangeDepartmentHead = ({ isOpen, onClose }: DialogProps) => {
    const { department }: any = usePage().props;
    const { data, setData, put, processing, errors } = useForm<{ head_id: string }>({
        head_id: department.head_id || '',
    });
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('departments.updateHead', department.id), {
            onSuccess: () => {
                onClose();
                toast.success('Department head updated successfully!');
            },
        });
    };
    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Change Department Head</DialogTitle>
                    <DialogDescription>Select a new head for the department.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="">
                    <div className="mb-3 grid gap-2">
                        <Label htmlFor="name">HOD</Label>

                        <Select
                            defaultValue={data.head_id.toString()}
                            onValueChange={(value) => {
                                setData('head_id', value);
                            }}
                        >
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Select Department Head" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    {department.members.map((member: any) => (
                                        <SelectItem key={member.id} value={member.id.toString()}>
                                            {member.name} <span className="text-sm text-muted-foreground">({member.email})</span>
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>

                        <InputError className="" message={errors.head_id} />

                        <div className="mt-4 flex justify-end gap-4">
                            <Button type="button" variant="outline" disabled={processing} onClick={() => onClose()}>
                                Cancel
                            </Button>
                            <Button type="submit" variant="default" disabled={processing}>
                                {processing ? 'Saving...' : 'Save'}
                            </Button>
                        </div>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default ChangeDepartmentHead;
