import dayjs from 'dayjs';
import { Clock } from 'lucide-react';
import { useEffect, useState } from 'react';

interface ApprovalStep {
    status: string;
    approved_at: string | null;
    step_name: string;
    approver_role: string;
}

interface CountdownTimerProps {
    submittedAt: string; // ISO string
    approvalSteps?: ApprovalStep[]; // array of steps
}

/**
 * Get duration (in minutes) for a given step
 */
function getStepDuration(role?: string): number {
    if (!role) return 90;

    const normalized = role.toLowerCase();

    if (normalized.includes('managing-director')) {
        return 5 * 60;
    }

    if (normalized.includes('executive-director')) {
        return 5 * 60;
    }

    if (normalized.includes('audit_head')) {
        return 5 * 60;
    }

    return 90;
}

const CountdownTimer = ({ submittedAt, approvalSteps = [] }: CountdownTimerProps) => {
    const [expired, setExpired] = useState(false);
    const [remaining, setRemaining] = useState('');

    const getStartTime = () => {
        const lastApproved = approvalSteps
            .filter((step) => step.approved_at)
            .sort((a, b) => new Date(b.approved_at!).getTime() - new Date(a.approved_at!).getTime())[0];

        return lastApproved ? dayjs(lastApproved.approved_at!) : dayjs(submittedAt);
    };

    const getActiveStep = () => {
        const lastApprovedIndex = approvalSteps.findIndex((s) => s.approved_at !== null);

        if (lastApprovedIndex !== -1) {
            return approvalSteps[lastApprovedIndex + 1];
        }

        return approvalSteps[0];
    };

    useEffect(() => {
        const updateTimer = () => {
            const startTime = getStartTime();
            const activeStep = getActiveStep();

            if (!startTime.isValid()) {
                setExpired(true);
                setRemaining('');
                return;
            }

            const durationMins = getStepDuration(activeStep.approver_role);
            const deadline = startTime.add(durationMins, 'minute');
            const now = dayjs();

            if (!deadline.isValid() || now.isAfter(deadline)) {
                setExpired(true);
                setRemaining('');
                return;
            }

            const diff = deadline.diff(now);

            if (isNaN(diff)) {
                setExpired(true);
                setRemaining('');
                return;
            }

            const mins = Math.floor(diff / (1000 * 60));
            const secs = Math.floor((diff % (1000 * 60)) / 1000);
            setRemaining(`${mins}m ${secs}s`);
        };

        updateTimer(); // run immediately on mount
        const interval = setInterval(updateTimer, 1000);

        return () => clearInterval(interval);
    }, [submittedAt, approvalSteps]);

    return (
        <div className="flex items-center gap-2">
            <Clock size={16} className="text-gray-600" />
            <span className="text-sm text-gray-700">Approval Deadline:</span>
            {expired ? (
                <span className="rounded bg-red-100 px-2 py-1 text-xs font-semibold text-red-600">Expired</span>
            ) : (
                <span className="rounded bg-green-100 px-2 py-1 text-xs font-semibold text-green-600">{remaining}</span>
            )}
        </div>
    );
};

export default CountdownTimer;
