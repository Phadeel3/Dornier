import StatusBadge from '@/components/StatusBadge';
import { Button } from '@/components/ui/button';
import UserAvatar from '@/components/user-avatar';
import clsx from 'clsx';
import dayjs from 'dayjs';
import { Calendar, CalendarDays, Car, Circle, MapPin, MapPinHouse, User } from 'lucide-react';
import React, { ReactNode } from 'react';
import { ApprovalDialog } from './confirm-dialog';

// Maps passed in from your parent (keep them outside so the component stays reusable)
type RequestDetailsProps = {
    requestDetails: any;
    canApprove?: boolean;
    isDialogOpen: boolean;
    setDialogOpen: (open: boolean) => void;
    action: 'approve' | 'reject' | 'review';
    setAction: React.Dispatch<React.SetStateAction<'approve' | 'reject' | 'review'>>;
    handleConfirm: (status: 'approved' | 'rejected' | 'review', remarks?: string) => void;
    iconMap: Record<string, React.ReactNode>;
    styleMap: Record<string, string>;
};

type InfoRowProps = {
    icon: ReactNode;
    label: string;
    value: string | ReactNode;
    className?: string;
};

function InfoRow({ icon, label, value, className }: InfoRowProps) {
    return (
        <div className={clsx('grid grid-cols-[20px_150px_1fr] items-center gap-3 py-2', className)}>
            <div className="flex h-4 w-4 items-center justify-center rounded-full">{icon}</div>
            <span className="text-sm font-medium text-gray-500">{label}</span>
            <span className="text-base font-medium text-gray-800">{value}</span>
        </div>
    );
}

const RequestDetails: React.FC<RequestDetailsProps> = ({
    requestDetails,
    canApprove,
    isDialogOpen,
    setDialogOpen,
    action,
    setAction,
    handleConfirm,
    iconMap,
    styleMap,
}) => {
    return (
        <div className="my-5 p-1">
            <span className="text-xl font-medium">Request Details</span>
            <div className="grid grid-cols-2">
                <div>
                    <InfoRow
                        icon={<User />}
                        label="Requested by"
                        value={
                            <div className="flex gap-1.5">
                                <UserAvatar email={requestDetails.user?.email} name={requestDetails.user?.name} />
                                <span className="flex flex-col font-medium">
                                    {requestDetails.user?.name}
                                    <div className="flex gap-2">
                                        <span className="text-left text-xs font-light text-muted-foreground">
                                            {requestDetails.user?.employee_code}
                                        </span>
                                        <span className="text-xs font-light text-muted-foreground capitalize">{requestDetails.user?.email}</span>
                                        <span className="text-dark rounded bg-blue-100 px-3 text-xs font-light capitalize">
                                            {requestDetails.user?.department?.name}
                                        </span>
                                    </div>
                                </span>
                            </div>
                        }
                    />

                    <InfoRow
                        icon={<Calendar className="h-5 w-5 text-muted-foreground" />}
                        label="Created on"
                        value={dayjs(requestDetails?.requestable?.created_at).format('MMMM D, YYYY')}
                    />

                    <InfoRow
                        icon={<MapPin className="h-5 w-5 text-muted-foreground" />}
                        label="Destination"
                        value={requestDetails?.requestable?.destination}
                    />

                    <InfoRow
                        icon={<Car className="h-5 w-5 text-muted-foreground" />}
                        label="Mode of Travel"
                        value={
                            <div className="flex flex-wrap gap-2">
                                {requestDetails?.requestable?.mode_of_transport?.map((mode: string, i: number) => (
                                    <span
                                        key={i}
                                        className={`flex items-center gap-3 rounded-sm px-1.5 py-1 text-sm font-medium ${
                                            styleMap[mode] ?? 'bg-gray-100 text-gray-700'
                                        }`}
                                    >
                                        {iconMap[mode] ?? null}
                                        {mode}
                                    </span>
                                ))}
                            </div>
                        }
                    />
                </div>

                <div>
                    <InfoRow
                        icon={<MapPinHouse className="h-5 w-5 text-muted-foreground" />}
                        label="Station"
                        value={requestDetails.user?.station?.name}
                    />

                    <InfoRow
                        icon={<CalendarDays className="h-5 w-5 text-muted-foreground" />}
                        label="Departure Date"
                        value={
                            requestDetails?.requestable?.departure_date ? dayjs(requestDetails.requestable.departure_date).format('MMMM D, YYYY') : ''
                        }
                    />

                    <InfoRow
                        icon={<CalendarDays className="h-5 w-5 text-muted-foreground" />}
                        label="Return Date"
                        value={
                            requestDetails?.requestable?.return_date ? (
                                <div className="flex">
                                    <span>{dayjs(requestDetails.requestable.return_date).format('MMMM D, YYYY')}</span>
                                    {requestDetails?.requestable?.departure_date && (
                                        <span className="ml-2 text-sm text-gray-500">
                                            {(() => {
                                                const days = dayjs(requestDetails.requestable.return_date).diff(
                                                    dayjs(requestDetails.requestable.departure_date),
                                                    'day',
                                                );
                                                const nights = days > 0 ? days - 1 : 0;
                                                return `(${days} ${days === 1 ? 'day' : 'days'} / ${nights} ${nights === 1 ? 'night' : 'nights'})`;
                                            })()}
                                        </span>
                                    )}
                                </div>
                            ) : (
                                ''
                            )
                        }
                    />

                    <InfoRow
                        icon={<Circle className="h-5 w-5 text-muted-foreground" />}
                        label="Status"
                        value={requestDetails?.status && <StatusBadge status={requestDetails.status} />}
                    />
                </div>
            </div>

            <InfoRow
                icon={<MapPin className="h-5 w-5 text-muted-foreground" />}
                label="Purpose"
                value={<div className="p-1">{requestDetails?.requestable?.purpose}</div>}
                className="items-start"
            />

            <span className="text-lg font-normal">Expenses</span>
            <div className="mt-3">
                <div className="grid grid-cols-4 divide-x rounded-md border text-start">
                    <div className="p-4">
                        <div className="text-sm font-medium text-gray-500">Transportation</div>
                        <div className="text-sm font-semibold text-gray-800">
                            ₦{new Intl.NumberFormat('en-NG').format(Number(requestDetails.requestable.daily_expenses[0].transportation))}
                        </div>
                    </div>

                    <div className="p-4">
                        <div className="text-sm font-medium text-gray-500">Accommodation</div>
                        <div className="text-sm font-semibold text-gray-800">
                            ₦{new Intl.NumberFormat('en-NG').format(Number(requestDetails.requestable.daily_expenses[0].accommodation))}
                        </div>
                    </div>

                    <div className="p-4">
                        <div className="text-sm font-medium text-gray-500">Feeding</div>
                        <div className="text-sm font-semibold text-gray-800">
                            ₦{new Intl.NumberFormat('en-NG').format(Number(requestDetails.requestable.daily_expenses[0].feeding))}
                        </div>
                    </div>

                    <div className="p-4">
                        <div className="text-sm font-medium text-gray-500">Local Transport</div>
                        <div className="text-sm font-semibold text-gray-800">
                            ₦{new Intl.NumberFormat('en-NG').format(Number(requestDetails.requestable.daily_expenses[0].local_transportation))}
                        </div>
                    </div>
                </div>
            </div>

            
        </div>
    );
};

export default RequestDetails;
