import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Combobox } from '@/components/ui/ComboBox';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useForm, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

interface CreateStationDialogProps {
    open: boolean;
    setOpen: (open: boolean) => void;
    stationId?: number | null;
}

export default function NewStation({ open, setOpen, stationId }: CreateStationDialogProps) {
    const { stations, users }: any = usePage().props;
    const station = stations.find((s: any) => s.id === stationId);
    const isEdit = !!stationId;
    const { data, setData, post, put, processing, reset, errors } = useForm({
        name: '',
        description: '',
        parent_station_id: '',
        manager_id: '',
    });

    // Whenever station changes, update form values
    useEffect(() => {
        if (station) {
            setData({
                name: station.name ?? '',
                description: station.description ?? '',
                parent_station_id: station.parent_station_id ? String(station.parent_station_id) : '',
                manager_id: station.resolved_manager_id ? String(station.resolved_manager_id) : '',
            });
        } else {
            reset(); // fresh form for create
        }
    }, [station]);


    const [query, setQuery] = useState('');

    const filteredUsers =
        query === ''
            ? users
            : users.filter((u: any) => u.name.toLowerCase().includes(query.toLowerCase()) || u.email.toLowerCase().includes(query.toLowerCase()));

    const handleSubmit = () => {
        post(route('stations.store'), {
            onSuccess: () => {
                toast.success('Station created successfully');
                reset();
                setOpen(false);
            },
            onError: () => {
                toast.error('Failed to create station');
            },
        });
    };

    useEffect(() => {
        if (!open) reset();
    }, [open]);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{isEdit ? 'Edit Station' : 'Add New Station'}</DialogTitle>
                </DialogHeader>
                <div className="flex flex-col gap-4">
                    <div>
                        <Input placeholder="Station Name" value={data.name} onChange={(e) => setData('name', e.target.value)} disabled={isEdit} />
                        <InputError message={errors.name} />
                    </div>
                    <div>
                        <Textarea
                            placeholder="Description"
                            rows={3}
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                        />
                        <InputError message={errors.description} />
                    </div>
                    {isEdit && (
                        <div className="w-full">
                            <Combobox
                                options={users.map((u: any) => ({
                                    value: u.id,
                                    label: `${u.name} (${u.email})`,
                                }))}
                                value={data.manager_id}
                                onChange={(val) => setData('manager_id', val ?? '')}
                                placeholder="Select Manager"
                                searchPlaceholder="Search users..."
                                className="w-full"
                            />
                            <InputError message={errors.manager_id} />
                        </div>
                    )}
                    <div>
                        <Select value={data.parent_station_id} onValueChange={(val) => setData('parent_station_id', val)}>
                            <SelectTrigger>
                                <SelectValue placeholder="Optional Parent Station" />
                            </SelectTrigger>
                            <SelectContent>
                                {stations.map((station: any) => (
                                    <SelectItem key={station.id} value={String(station.id)}>
                                        {station.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <InputError message={errors.parent_station_id} />
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setOpen(false)}>
                        Cancel
                    </Button>
                    <Button onClick={handleSubmit} disabled={processing}>
                        {processing ? 'Saving...' : 'Save'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
