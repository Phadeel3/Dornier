import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import TravelRequestForm from './Forms/TravelRequestForm';

const EditRequest = ({ requestId, isOpen, openEditRequest }: { requestId: number; isOpen: boolean; openEditRequest: any }) => {
    const [loading, setLoading] = useState<boolean>(false);
    const [requestDetails, setRequestDetails] = useState<any>(null);
    const onClose = () => {
        openEditRequest(0);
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

    return (
        <Sheet open={isOpen} onOpenChange={onClose}>
            <SheetContent className="m-3 h-[97vh] min-w-7xl rounded-lg sm:w-[540px]">
                <SheetHeader>
                    <SheetTitle>Edit Request</SheetTitle>
                </SheetHeader>
                {requestDetails && requestDetails.type === 'travel_request' && (
                    <div className="p-4">
                        <TravelRequestForm closeForm={onClose} request={requestDetails} />
                    </div>
                )}
            </SheetContent>
        </Sheet>
    );
};

export default EditRequest;
