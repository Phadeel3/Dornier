import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useForm } from '@inertiajs/react';

interface Props {
    openNewDeptForm: boolean;
    setOpenNewDeptForm: (value: boolean) => void;
}

const CreateDepartmentModal = ({ openNewDeptForm, setOpenNewDeptForm }: Props) => {
    const { data, setData, post, processing, reset, errors } = useForm({
        name: '',
        head_id: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('departments.store'), {
            onSuccess: () => {
                reset();
                setOpenNewDeptForm(false);
            },
        });
    };

    return (
        <Dialog open={openNewDeptForm} onOpenChange={setOpenNewDeptForm}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Create Department</DialogTitle>
                </DialogHeader>

                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <Label htmlFor="name">Department Name</Label>
                        <Input id="name" value={data.name} onChange={(e) => setData('name', e.target.value)} required />
                        <InputError message={errors.name} />
                    </div>

                    {/* <div>
                        <Label htmlFor="head_id">Head (User ID)</Label>
                        <Input id="head_id" type="number" value={data.head_id} onChange={(e) => setData('head_id', e.target.value)} />
                        <InputError message={errors.head_id} />
                    </div> */}

                    <DialogFooter>
                        <Button type="submit" disabled={processing}>
                            Save
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default CreateDepartmentModal;
