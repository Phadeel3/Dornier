import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import DatePicker from '@/components/ui/datepicker';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { router } from '@inertiajs/react';
import { useForm } from 'laravel-precognition-react-inertia';
import { Loader2Icon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

type ExpenseRow = {
    transportation: string;
    accommodation: string;
    feeding: string;
    local_transportation: string;
};

type TravelRequestFormProps = {
    closeForm: () => void;
    request?: any;
};

const transportOptions = ['Air', 'Road', 'Train'];

const TravelRequestForm = ({ closeForm, request }: TravelRequestFormProps) => {
    const { data, setData, errors, processing, post, put, reset, transform } = useForm('post', '/travel-request', {
        destination: request?.requestable?.destination || '',
        purpose: request?.requestable?.purpose || '',
        departure_date: request?.requestable?.departure_date || '',
        return_date: request?.requestable?.return_date || '',
        daily_expenses: request?.requestable?.daily_expenses || [],
        mode_of_transport: request?.requestable?.mode_of_transport || [],
        estimated_cost: request?.requestable?.estimated_cost || '',
        status: 'draft',
        priority: request?.priority || 'Medium',
    });
    const [rows, setRows] = useState<ExpenseRow[]>([{ transportation: '', accommodation: '', feeding: '', local_transportation: '' }]);

    const totals = rows.reduce(
        (acc, row) => {
            acc.transportation += Number(row.transportation) || 0;
            acc.accommodation += Number(row.accommodation) || 0;
            acc.feeding += Number(row.feeding) || 0;
            acc.local_transportation += Number(row.local_transportation) || 0;
            return acc;
        },
        { transportation: 0, accommodation: 0, feeding: 0, local_transportation: 0 },
    );

    const grandTotal = totals.transportation + totals.accommodation + totals.feeding + totals.local_transportation;
    useEffect(() => {
        if (request?.requestable?.daily_expenses?.length) {
            setRows(request.requestable.daily_expenses);
        }
    }, [request]);
    useEffect(() => {
        setData('daily_expenses', rows);

        const total = rows.reduce((sum, row) => {
            return (
                sum +
                (Number(row.transportation) || 0) +
                (Number(row.accommodation) || 0) +
                (Number(row.feeding) || 0) +
                (Number(row.local_transportation) || 0)
            );
        }, 0);

        setData('estimated_cost', total.toString());
    }, [rows]);
    const handleChange = (index: number, field: keyof ExpenseRow, value: string) => {
        const updated = [...rows];
        updated[index][field] = value;
        setRows(updated);
    };

    const addRow = () => {
        setRows([...rows, { transportation: '', accommodation: '', feeding: '', local_transportation: '' }]);
    };

    const deleteRow = (index: number) => {
        setRows(rows.filter((_, i) => i !== index));
    };

    const toggleTransport = (mode: string) => {
        if (data.mode_of_transport.includes(mode)) {
            setData(
                'mode_of_transport',
                data.mode_of_transport.filter((m: string) => m !== mode),
            );
        } else {
            setData('mode_of_transport', [...data.mode_of_transport, mode]);
        }
    };

    const handleSaveOrSubmit = (e: React.FormEvent, status: 'draft' | 'submitted') => {
        e.preventDefault();

        transform((data) => ({
            ...data,
            status: status,
        }));
        const isEdit = !!request?.id;
        if (isEdit) {
            put(route('travelRequest.update', request.id), {
                preserveScroll: true,
                onSuccess: () => {
                    toast.success('Your request was updated!');
                    closeForm();
                    router.reload({ only: ['auth', 'requests'] });
                    reset();
                },
            });
        } else {
            post(route('travelRequest.store'), {
                preserveScroll: true,
                onSuccess: () => {
                    toast.success('Your request was submitted!');
                    closeForm();
                    reset();
                },
            });
        }
    };

    return (
        <div>
            <form>
                <div className="mb-3 grid gap-2">
                    <Label htmlFor="Priority" required>
                        Priority
                    </Label>
                    <RadioGroup value={data.priority} onValueChange={(value) => setData('priority', value)} className="flex gap-6">
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="High" id="priority-high" />
                            <Label htmlFor="priority-high">High</Label>
                        </div>

                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="Medium" id="priority-medium" />
                            <Label htmlFor="priority-medium">Medium</Label>
                        </div>

                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="Low" id="priority-low" />
                            <Label htmlFor="priority-low">Low</Label>
                        </div>
                    </RadioGroup>
                    <InputError className="" message={errors.priority} />
                </div>
                <div className="mb-3 grid gap-2">
                    <Label htmlFor="Destination" required>
                        Destination
                    </Label>
                    <Input
                        id="destination"
                        className="mt-1 block w-full"
                        value={data.destination}
                        onChange={(e) => setData('destination', e.target.value)}
                        autoComplete="destination"
                        placeholder="Travel Destination"
                    />
                    <InputError className="" message={errors.destination} />
                </div>
                <div className="mb-3 grid gap-2">
                    <Label htmlFor="purpose" required>
                        Purpose of travel
                    </Label>
                    <Textarea
                        id="purpose"
                        className="mt-1 block w-full"
                        rows={3}
                        value={data.purpose}
                        onChange={(e) => setData('purpose', e.target.value)}
                        autoComplete="purpose"
                        placeholder="Purpose of travel"
                    />
                    <InputError className="" message={errors.purpose} />
                </div>
                <div className="mb-3 grid grid-cols-2 gap-2">
                    <div className="grid gap-2">
                        <Label htmlFor="travelDate" required>
                            Travel date
                        </Label>
                        <DatePicker
                            placeholder="Travel Date"
                            value={data.departure_date ? new Date(data.departure_date) : undefined}
                            onChange={(date) => {
                                if (date) {
                                    setData('departure_date', date.toISOString().split('T')[0]); // store as "YYYY-MM-DD"
                                } else {
                                    setData('departure_date', '');
                                }
                            }}
                            className="mt-1 w-full"
                        />
                        <InputError className="" message={errors.departure_date} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="returnDate">Return date</Label>
                        <DatePicker
                            placeholder="Return date"
                            value={data.return_date ? new Date(data.return_date) : undefined}
                            onChange={(date) => {
                                if (date) {
                                    setData('return_date', date.toISOString().split('T')[0]); // store as "YYYY-MM-DD"
                                } else {
                                    setData('return_date', '');
                                }
                            }}
                            className="mt-1 w-full"
                        />
                        <InputError className="" message={errors.return_date} />
                    </div>
                </div>
                <div className="mb-3 grid gap-2">
                    <Label required>Mode of Transportation</Label>
                    <div className="flex gap-4">
                        {transportOptions.map((option) => (
                            <div key={option} className="flex items-center gap-2">
                                <Checkbox
                                    id={option}
                                    checked={data.mode_of_transport.includes(option)}
                                    onCheckedChange={() => toggleTransport(option)}
                                />
                                <Label htmlFor={option}>{option}</Label>
                            </div>
                        ))}
                    </div>
                    {errors.mode_of_transport && <InputError message={errors.mode_of_transport} />}
                </div>
                <div className="space-y-4">
                    <Label className="block">Expenses per day</Label>
                    <div className="grid grid-cols-[1fr_1fr_1fr_1fr_auto] items-center gap-4 border-b pb-2">
                        <div className="text-left">Transportation</div>
                        <div className="text-left">Accommodation</div>
                        <div className="text-left">Feeding</div>
                        <div className="text-left">Local Transport</div>
                        <div className="text-left"></div>
                    </div>
                    {rows.map((row, index) => (
                        <div key={index} className="mt-2 grid grid-cols-[1fr_1fr_1fr_1fr_auto] items-center gap-4">
                            <div className="relative">
                                <span className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-500">₦</span>
                                <Input
                                    type="number"
                                    placeholder="Transportation/Fuel"
                                    className="input-number pl-7"
                                    value={row.transportation}
                                    onChange={(e) => handleChange(index, 'transportation', e.target.value)}
                                />
                            </div>
                            <div className="relative">
                                <span className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-500">₦</span>
                                <Input
                                    type="number"
                                    placeholder="Accommodation"
                                    value={row.accommodation}
                                    onChange={(e) => handleChange(index, 'accommodation', e.target.value)}
                                    className="input-number pl-7"
                                />
                            </div>
                            <div className="relative">
                                <span className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-500">₦</span>
                                <Input
                                    type="number"
                                    placeholder="Feeding"
                                    value={row.feeding}
                                    onChange={(e) => handleChange(index, 'feeding', e.target.value)}
                                    className="input-number pl-7"
                                />
                            </div>

                            <div className="relative">
                                <span className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-500">₦</span>
                                <Input
                                    type="number"
                                    placeholder="Local Transportation"
                                    value={row.local_transportation}
                                    onChange={(e) => handleChange(index, 'local_transportation', e.target.value)}
                                    className="input-number pl-7"
                                />
                            </div>
                            {/* <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={() => deleteRow(index)}
                                className="text-red-500 hover:bg-red-100 hover:text-red-700"
                            >
                                <Trash2 className="h-4 w-4" />
                            </Button> */}
                        </div>
                    ))}

                    {/* <Button type="button" variant="outline" onClick={addRow}>
                        + Add Day
                    </Button> */}
                </div>
                <div className="my-4 grid grid-cols-[1fr_1fr_1fr_1fr_auto] items-center gap-4 font-semibold">
                    <div className="text-right">₦{totals.transportation.toLocaleString()}</div>
                    <div className="text-right">₦{totals.accommodation.toLocaleString()}</div>
                    <div className="text-right">₦{totals.feeding.toLocaleString()}</div>
                    <div className="text-right">₦{totals.local_transportation.toLocaleString()}</div>
                    <div></div>
                </div>
                <div className="my-4 grid grid-cols-[1fr_1fr_1fr_1fr_auto] items-center gap-4 border-t pt-2 font-bold">
                    <div></div>
                    <div></div>
                    <div className="text-right">Total</div>
                    <div className="text-right text-green-600">₦{grandTotal.toLocaleString()}</div>
                    <div></div>
                </div>
                <div className="float-end flex gap-2">
                    <Button variant={'outline'} disabled={processing}>
                        Cancel
                    </Button>
                    <Button className="bg-blue-500" onClick={(e) => handleSaveOrSubmit(e, 'draft')} disabled={processing}>
                        Save
                    </Button>
                    <Button onClick={(e) => handleSaveOrSubmit(e, 'submitted')} disabled={processing}>
                        {processing ? (
                            <>
                                <Loader2Icon className="h-4 w-4 animate-spin" />
                                Please wait...
                            </>
                        ) : (
                            'Submit'
                        )}
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default TravelRequestForm;
