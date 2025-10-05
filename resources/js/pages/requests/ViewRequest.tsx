import ApprovalSteps from '@/components/approval-steps';
import CountdownTimer from '@/components/countdown-timer';
import { PriorityBadge } from '@/components/priority-badge';
import BorderedTabs from '@/components/ui/BorderedTabs';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { SharedData } from '@/types';
import { router, usePage } from '@inertiajs/react';
import axios from 'axios';
import { Car, LoaderCircle, Plane, Train } from 'lucide-react';
import { JSX, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { ApprovalDialog } from './confirm-dialog';
import RequestDetails from './RequestDetails';

const iconMap: Record<string, JSX.Element> = {
    Air: <Plane className="h-4 w-4 text-blue-500" />,
    Road: <Car className="h-4 w-4 text-green-500" />,
    Train: <Train className="h-4 w-4 text-violet-700" />,
};

const styleMap: Record<string, string> = {
    Air: 'bg-blue-100 text-blue-700',
    Road: 'bg-green-100 text-green-700',
    Train: 'bg-violet-200 text-violet-700',
};

const ViewRequest = ({ requestId, isOpen, openViewRequest }: { requestId: number; isOpen: boolean; openViewRequest: any }) => {
    const page = usePage<SharedData>();
    const [requestDetails, setRequestDetails] = useState<any>(null);
    const [isDialogOpen, setDialogOpen] = useState(false);
    const [loading, setLoading] = useState<boolean>(false);
    const [action, setAction] = useState<'approve' | 'reject' | 'review'>('approve');
    const handleClose = () => {
        openViewRequest(false);
    };
    const userId = page.props.auth.user.id;

    const currentStep = requestDetails?.approval_steps.find((step: any) => step.status === 'pending');

    const canApprove = currentStep && currentStep.approver_id === userId;

    function formatType(type?: string) {
        if (!type) return '';
        return type.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    }

    const handleConfirm = (status: 'approved' | 'rejected' | 'review', remarks?: string) => {
        setLoading(true);
        router.post(
            `/requests/${requestId}/approve`,
            { status, remarks },
            {
                onSuccess: () => {
                    handleClose();
                    toast.success(`Request ${status}`, {
                        description: `The request has been ${status}.`,
                    });
                    setDialogOpen(false);
                },
                onError: (errors) => {
                    toast.error('Error', {
                        description: errors.message || 'Something went wrong.',
                    });
                },
                onFinish: () => {
                    setLoading(false);
                },
            },
        );
    };

    useEffect(() => {
        setLoading(true);
        try {
            const fetchRequestDetail = async (requestId: number) => {
                const { data } = await axios.get(`/requests/${requestId}`);
                setRequestDetails(data);
            };

            requestId && fetchRequestDetail(requestId);
        } catch (error) {
            toast.error('An error occured');
            console.log('Error fetching request detail: ', error);
        } finally {
            setLoading(false);
        }
    }, [requestId]);

    console.log('request details >>', requestDetails);

    if (loading) return <div>Loading...</div>;
    if (!requestDetails) return <></>;

    return (
        <Sheet open={isOpen} onOpenChange={() => handleClose()}>
            <SheetContent className="m-3 flex h-[97vh] min-w-7xl flex-col rounded-lg sm:w-[540px]">
                <SheetHeader>
                    <SheetTitle className="mr-8 flex items-center justify-between gap-3">
                        <div>
                            <span className="mr-2 font-light text-muted-foreground">{formatType(requestDetails?.type)}</span>
                        </div>
                    </SheetTitle>
                </SheetHeader>

                {/* Main scrollable content */}
                <div className="flex-1 overflow-y-auto px-4">
                    <div className="item flex items-start justify-between gap-2">
                        <span className="flex flex-col items-start gap-2">
                            <span className="text-2xl font-medium">{requestDetails?.reference_code}</span>
                            <CountdownTimer submittedAt={requestDetails?.submitted_at} approvalSteps={requestDetails?.approval_steps} />
                        </span>
                        <span></span>
                        <span>
                            <PriorityBadge priority={requestDetails?.priority} />
                        </span>
                    </div>

                    <BorderedTabs
                        tabs={[
                            {
                                id: 'home',
                                label: 'Details',
                                content: (
                                    <RequestDetails
                                        requestDetails={requestDetails}
                                        canApprove={canApprove}
                                        isDialogOpen={isDialogOpen}
                                        setDialogOpen={setDialogOpen}
                                        action={action}
                                        setAction={setAction}
                                        handleConfirm={handleConfirm}
                                        iconMap={iconMap}
                                        styleMap={styleMap}
                                    />
                                ),
                            },
                            {
                                id: 'profile',
                                label: 'Approvals',
                                content: (
                                    <div className="mt-4">
                                        <ApprovalSteps steps={requestDetails.approval_steps} />
                                    </div>
                                ),
                            },
                        ]}
                    />

                    <ApprovalDialog isOpen={isDialogOpen} action={action} onClose={() => setDialogOpen(false)} onConfirm={handleConfirm} />
                </div>

                {/* Sticky footer */}
                {canApprove && (
                    <div className="flex justify-end gap-4 border-t p-4">
                        <Button
                            variant="default"
                            disabled={loading}
                            onClick={() => {
                                setAction('review');
                                setDialogOpen(true);
                            }}
                        >
                            Request Update
                        </Button>
                        <Button
                            variant="destructive"
                            disabled={loading}
                            onClick={() => {
                                setAction('reject');
                                setDialogOpen(true);
                            }}
                        >
                            Reject
                        </Button>
                        <Button
                            variant="default"
                            className="bg-green-600"
                            disabled={loading}
                            onClick={() => {
                                setAction('approve');
                                setDialogOpen(true);
                            }}
                        >
                            {loading && <LoaderCircle className="h-4 w-4 animate-spin" />} Approve
                        </Button>
                    </div>
                )}
            </SheetContent>
        </Sheet>
    );
};

export default ViewRequest;
