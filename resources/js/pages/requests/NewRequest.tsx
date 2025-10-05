import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Icon } from '@/components/ui/icon';
import {
    ArrowRightLeft,
    CalendarMinus,
    CarFront,
    IdCard,
    LogOut,
    Plane,
    PlaneTakeoff,
    ReceiptText,
    ShieldCheck,
    ShoppingCart,
    UserPlus,
    Wrench,
} from 'lucide-react';
import { useState } from 'react';
import TravelRequestForm from './Forms/TravelRequestForm';

const requestTypes = [
    {
        icon: Plane,
        id: 'aircraftRelated',
        label: 'Aircraft Related Request',
        description: 'Submit requests for aircraft maintenance, parts and technical services.',
        disabled: true,
    },
    {
        icon: PlaneTakeoff,
        id: 'travel',
        label: 'Travel Request',
        description: 'Submit requests for business travel, accomodations and related expences.',
    },
    {
        icon: ReceiptText,
        id: 'expense',
        label: 'Expense Request',
        description: 'Request reimbursment for business-related expenses and purchases.',
        disabled: true,
    },
    {
        icon: ShoppingCart,
        id: 'purchase',
        label: 'Purchase Request',
        description: 'Request approval for equipment, supplies or service purchases.',
        disabled: true,
    },
    {
        icon: CalendarMinus,
        id: 'leave',
        label: 'Leave Request',
        description: 'Apply for vacation, sick leave or other time off requests.',
        disabled: true,
    },
    {
        icon: ShieldCheck,
        id: 'staffLeave',
        label: 'Dornier Staff Leave Certificate',
        description: 'Apply for official leave certificate for Dornier staff members.',
        disabled: true,
    },
    {
        icon: LogOut,
        id: 'exitClearance',
        label: 'Employee Exit Clearance Form',
        description: 'Complete exit clearance process - Form EEC11-24.',
        disabled: true,
    },
    {
        icon: Wrench,
        id: 'jobRepairWork',
        label: 'Job Repair Work Request',
        description: 'Submit requests for maintenance and repair work.',
        disabled: true,
    },
    {
        icon: IdCard,
        id: 'PMASStaffLeave',
        label: 'PMAS Staff Leave Certificate',
        description: 'Apply for official leave certificate for PMAS staff members.',
        disabled: true,
    },
    {
        icon: UserPlus,
        id: 'staffRequisition',
        label: 'Staff Requisition Form',
        description: 'Request for new staff recruitment and hiring.',
        disabled: true,
    },
    {
        icon: ArrowRightLeft,
        id: 'staffTransfer',
        label: 'Staff Transfer Form',
        description: 'Request for internal staff transfer between departments.',
        disabled: true,
    },
    {
        icon: CarFront,
        id: 'vehiclePass',
        label: 'Vehicle Pass Form',
        description: 'Apply for vehicle access pass and parking permits.',
        disabled: true,
    },
];

const NewRequest = ({ isOpen, openForm }: { isOpen: boolean; openForm: any }) => {
    const [requestType, setRequestType] = useState<string>('');
    const handleCloseForm = (open: boolean) => {
        openForm(open);
        if (!open) {
            setTimeout(() => setRequestType(''), 500); // match your dialog close animation duration
        }
    };
    return (
        <Dialog open={isOpen} onOpenChange={(open) => handleCloseForm(open)}>
            <DialogContent className="sm:max-w-[1120px]">
                <DialogHeader>
                    <DialogTitle>Create a new request</DialogTitle>
                    <DialogDescription>
                        {requestType === '' ? 'Start by selecting the request type from the options below.' : 'Please fill the form'}
                    </DialogDescription>
                </DialogHeader>
                <div className="mt-5">
                    {requestType === '' && (
                        <>
                            <div className="grid max-h-[75vh] grid-cols-3 gap-3 overflow-scroll">
                                {requestTypes.map((requestType) => (
                                    <div
                                        className={`relative flex flex-col gap-3 rounded-md border p-6 text-center transition duration-200 ${
                                            requestType.disabled
                                                ? 'cursor-not-allowed bg-gray-50 opacity-50'
                                                : 'cursor-pointer hover:-translate-y-1 hover:border-green-500 hover:bg-green-50 hover:shadow-lg'
                                        }`}
                                        key={requestType.id}
                                        onClick={() => {
                                            if (!requestType.disabled) {
                                                setRequestType(requestType.id);
                                            }
                                        }}
                                    >
                                        <div className="flex items-center justify-center">
                                            <Icon
                                                iconNode={requestType.icon}
                                                className={`h-7 w-7 ${requestType.disabled ? 'text-gray-400' : 'text-green-600'}`}
                                            />
                                        </div>
                                        <span className="text-xl font-semibold">{requestType.label}</span>
                                        <span className="text-sm">{requestType.description}</span>
                                        {requestType.disabled && (
                                            <span className="absolute top-2 right-2 rounded-full bg-yellow-100 px-2 py-1 text-xs font-semibold text-yellow-800">
                                                Coming Soon
                                            </span>
                                        )}
                                    </div>
                                ))}
                            </div>
                            <div className="mt-4 flex justify-end gap-4">
                                <Button variant="outline" onClick={() => handleCloseForm(false)}>
                                    Cancel
                                </Button>
                                {/* <Button>{'Next'}</Button> */}
                            </div>
                        </>
                    )}
                    <div className="max-h-[80vh] overflow-scroll">
                        {requestType === 'travel' && <TravelRequestForm closeForm={() => handleCloseForm(false)} />}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default NewRequest;
