import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';

type ApprovalDialogProps = {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (status: 'approved' | 'rejected' | 'review', remarks?: string) => void;
    action: 'approve' | 'reject' | 'review'; // 👈 determines the action
};

type ActionType = '' | 'approve' | 'reject' | 'review';

export function ApprovalDialog({ isOpen, onClose, onConfirm, action }: ApprovalDialogProps) {
    const [remarks, setRemarks] = useState('');

    const handleConfirm = () => {
        if (!action) return;
        const statusMap: Record<ActionType, 'approved' | 'rejected' | 'review'> = {
            approve: 'approved',
            reject: 'rejected',
            review: 'review',
            '': 'review',
        };

        onConfirm(statusMap[action], remarks || undefined);
        setRemarks('');
        onClose();
    };

    const titleMap: Record<ActionType, string> = {
        approve: 'Approve Request',
        reject: 'Reject Request',
        review: 'Send Back for Review',
        '': '',
    };

    const descriptionMap: Record<ActionType, string> = {
        approve: 'Are you sure you want to approve this request?',
        reject: 'Are you sure you want to reject this request?',
        review: 'Are you sure you want to send this request back for review?',
        '': '',
    };

    const buttonLabelMap: Record<ActionType, string> = {
        approve: 'Approve',
        reject: 'Reject',
        review: 'Send Back',
        '': 'Confirm',
    };
    const buttonVariantMap: Record<ActionType, 'default' | 'destructive' | 'secondary'> = {
        approve: 'default',
        reject: 'destructive',
        review: 'secondary',
        '': 'default',
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{titleMap[action]}</DialogTitle>
                    {action && <DialogDescription>{descriptionMap[action]}</DialogDescription>}
                </DialogHeader>

                <div className="my-4">
                    <label className="mb-1 block text-sm">Remarks (optional)</label>
                    <Textarea placeholder="Enter remarks..." value={remarks} onChange={(e) => setRemarks(e.target.value)} />
                </div>

                <DialogFooter className="flex justify-end gap-2">
                    <Button variant="outline" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button variant={buttonVariantMap[action]} onClick={handleConfirm} disabled={!action}>
                        {buttonLabelMap[action]}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
