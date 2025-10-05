import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import DatePicker from '@/components/ui/datepicker';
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

const CreateDelegationModal = ({ isOpen, onClose }: DialogProps) => {
    const { users }: any = usePage().props;

    const { data, setData, post, processing, errors, reset } = useForm<{
        delegate_id: string;
        starts_at: string;
        ends_at: string;
    }>({
        delegate_id: '',
        starts_at: '',
        ends_at: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('delegations.create'), {
            onSuccess: () => {
                reset();
                onClose();
                toast.success('Delegation created successfully!');
            },
        });
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Create Delegation</DialogTitle>
                    <DialogDescription>Assign a user to act on your behalf for a period.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3 grid gap-3">
                        <Label htmlFor="delegate_id">Delegate</Label>
                        <Select value={data.delegate_id} onValueChange={(value) => setData('delegate_id', value)}>
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Select a user" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    {users.map((u: any) => (
                                        <SelectItem key={u.id} value={u.id.toString()}>
                                            {u.name} <span className="text-sm text-muted-foreground">({u.email})</span>
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                        <InputError message={errors.delegate_id} />

                        <Label htmlFor="starts_at">Start Date</Label>
                        <DatePicker
                            placeholder="Select start date"
                            value={data.starts_at ? new Date(data.starts_at) : undefined}
                            onChange={(date) => {
                                if (date) {
                                    setData('starts_at', date.toISOString().split('T')[0]); // store as "YYYY-MM-DD"
                                } else {
                                    setData('starts_at', '');
                                }
                            }}
                            className="mt-1 w-full"
                        />
                        <InputError message={errors.starts_at} />

                        <Label htmlFor="ends_at">End Date</Label>
                        <DatePicker
                            placeholder="Select end date"
                            value={data.ends_at ? new Date(data.ends_at) : undefined}
                            onChange={(date) => {
                                if (date) {
                                    setData('ends_at', date.toISOString().split('T')[0]); // store as "YYYY-MM-DD"
                                } else {
                                    setData('ends_at', '');
                                }
                            }}
                            className="mt-1 w-full"
                        />
                        <InputError message={errors.ends_at} />

                        <div className="mt-4 flex justify-end gap-4">
                            <Button variant="outline" type="button" disabled={processing} onClick={onClose}>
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

export default CreateDelegationModal;
