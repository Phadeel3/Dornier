import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useForm } from '@inertiajs/react';

export default function ChangeSubUnitHeadDialog({ open, setOpen, subUnit }: any) {
    const { data, setData, put, processing, errors } = useForm({
        head_id: subUnit?.head_id || '',
    });

    const handleClose = () => {
        setOpen(false);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('subunits.updateHead', subUnit.id), {
            onSuccess: () => handleClose(),
        });
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Change Head of Sub Unit</DialogTitle>
                </DialogHeader>

                <form onSubmit={submit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="head_id">Select User</Label>
                        <Select value={data.head_id} onValueChange={(value) => setData('head_id', value)}>
                            <SelectTrigger id="head_id">
                                <SelectValue placeholder="-- Select a user --" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    {subUnit?.members?.map((user: any) => (
                                        <SelectItem key={user.id} value={String(user.id)}>
                                            {user.name} ({user.email})
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                        <InputError message={errors.head_id} />
                    </div>

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={handleClose}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Saving...' : 'Save'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
