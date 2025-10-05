import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useForm } from '@inertiajs/react';
import { toast } from 'sonner';

export default function CreateSubUnitDialog({ open, setOpen, departmentId }: any) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        department_id: departmentId,
    });

    const handleClose = () => {
        reset();
        setOpen(false);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('subunits.store'), {
            onSuccess: () => {
                toast.success('Sub unit created successfully!');
                handleClose();
            },
        });
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Create Sub Unit</DialogTitle>
                </DialogHeader>

                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label className="mb-2 block text-sm font-medium">Sub Unit Name</label>
                        <Input value={data.name} onChange={(e) => setData('name', e.target.value)} />
                        <InputError className="mt-1" message={errors.name} />
                    </div>

                    {/* ✅ No department select — we already know the parent department */}

                    <DialogFooter>
                        <Button type="button" variant="outline" disabled={processing} onClick={handleClose}>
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
