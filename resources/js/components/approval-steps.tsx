import { ScrollArea } from '@/components/ui/scroll-area';
import { Stepper, StepperDescription, StepperIndicator, StepperItem, StepperSeparator, StepperTitle, StepperTrigger } from '@/components/ui/stepper';
import dayjs from 'dayjs';

type UiStep = {
    id: number | string;
    step_name: string;
    description?: string;
    approver: any;
    status: 'approved' | 'pending' | 'rejected' | 'review';
    approved_at?: string;
    remarks?: string;
};

export default function ApprovalStepper({ steps }: { steps: UiStep[] }) {
    let value: number;
    const pendingIndex = steps.findIndex((s) => s.status === 'pending');
    const deniedIndex = steps.findIndex((s) => s.status === 'rejected');
    const reviewIndex = steps.findIndex((s) => s.status === 'review');
    if (deniedIndex !== -1) {
        value = deniedIndex + 1;
    } else if (pendingIndex !== -1) {
        value = pendingIndex + 1;
    } else if (reviewIndex !== -1) {
        value = reviewIndex + 1;
    } else {
        value = steps.length;
    }

    return (
        <ScrollArea className="h-[60vh] w-full">
            <Stepper value={value} orientation="vertical">
                {steps.map((step: UiStep, i) => {
                    return (
                        <StepperItem
                            key={i}
                            step={i + 1}
                            className="relative items-start not-last:flex-1"
                            status={step.status as 'approved' | 'rejected' | 'pending' | 'review'}
                        >
                            <StepperTrigger className="items-start rounded pb-12 last:pb-0">
                                <StepperIndicator />

                                <div className="mt-0.5 space-y-0.5 px-2 text-left">
                                    <StepperTitle>{step?.step_name}</StepperTitle>
                                    <StepperDescription>{step?.approver?.name}</StepperDescription>

                                    {/* Approved Status */}
                                    {step?.status === 'approved' && step?.approved_at && (
                                        <p className="text-xs font-medium text-green-600">
                                            Approved on {dayjs(step.approved_at).format('MMM D, YYYY h:mm A')}
                                        </p>
                                    )}

                                    {/* Rejected/Denied Status */}
                                    {step?.status === 'rejected' && step?.approved_at && (
                                        <p className="text-xs font-medium text-red-600">
                                            Denied on {dayjs(step.approved_at).format('MMM D, YYYY h:mm A')}
                                        </p>
                                    )}

                                    {/* Pending Status */}
                                    {step?.status === 'pending' && <p className="text-xs font-medium text-amber-500">Pending approval</p>}

                                    {/* Remarks */}
                                    {step?.remarks && <p className="text-xs text-gray-500 italic">Remarks: {step.remarks}</p>}
                                </div>
                            </StepperTrigger>
                            {i + 1 < steps?.length && (
                                <StepperSeparator className="absolute inset-y-0 top-[calc(1.5rem+0.125rem)] left-3 -order-1 m-0 -translate-x-1/2 group-data-[orientation=horizontal]/stepper:w-[calc(100%-1.5rem-0.25rem)] group-data-[orientation=horizontal]/stepper:flex-none group-data-[orientation=vertical]/stepper:h-[calc(100%-1.5rem-0.25rem)]" />
                            )}
                        </StepperItem>
                    );
                })}
            </Stepper>
        </ScrollArea>
    );
}
