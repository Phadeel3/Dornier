import { Badge } from '@/components/ui/badge';

type StatusBadgeProps = {
    status: string;
};

export default function StatusBadge({ status }: StatusBadgeProps) {
    let colorClass = '';
    let label = status;

    switch (status.toLowerCase()) {
        case 'pending':
        case 'submitted':
            colorClass = 'bg-blue-100 text-blue-800 border border-blue-200';
            label = 'Submitted';
            break;
        case 'approved':
            colorClass = 'bg-green-100 text-green-800 border border-green-200';
            label = 'Approved';
            break;
        case 'rejected':
            colorClass = 'bg-red-100 text-red-800 border border-red-200';
            label = 'Rejected';
            break;
        case 'pending approval':
            colorClass = 'bg-yellow-100 text-yellow-800 border border-yellow-200';
            label = 'Pending Approval';
            break;
        case 'in-progress':
            colorClass = 'bg-yellow-100 text-yellow-800 border border-yellow-200';
            label = 'In Progress';
            break;
        default:
            colorClass = 'bg-gray-100 text-gray-800 border border-gray-200';
            label = status;
            break;
    }

    return <Badge className={`p-1 capitalize ${colorClass} min-w-[120px]`}>{label}</Badge>;
}
