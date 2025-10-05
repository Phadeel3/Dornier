import { SharedData } from '@/types';
import { usePage } from '@inertiajs/react';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { Separator } from './ui/separator';
import UserAvatar from './user-avatar';

dayjs.extend(relativeTime);

function formatDate(dateString: string) {
    const date = dayjs(dateString);
    const now = dayjs();

    if (now.diff(date, 'hour') < 24) {
        return date.fromNow();
    }

    return date.format('MMM D, YYYY h:mm A');
}

const NotificationsMenuContent = () => {
    const { auth } = usePage<SharedData>().props;
    const { user } = auth;
    const notifications = user.notifications || [];
    return (
        <div className="">
            <span className="border-b-gray-800 text-lg font-bold">Notifications</span>
            <Separator className="my-3" />
            <div className="mt-4 flex flex-col gap-4">
                {notifications.length > 0 ? (
                    notifications.map((notification: any) => (
                        <div key={notification.id} className="flex cursor-pointer items-center gap-4 rounded-lg p-3 hover:bg-gray-100">
                            <UserAvatar size={40} email={notification.data.actor_email || 'UN'} name={notification.data.actor_name || 'U'} />
                            <div className="flex flex-col">
                                <div className="flex items-center gap-3">
                                    <span className="text-lg font-semibold">{notification.data.actor_name || 'Someone'}</span>
                                    <span className="text-xs font-extralight text-muted-foreground">{formatDate(notification.created_at)}</span>
                                </div>
                                <span>{notification.data.message}</span>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="flex flex-col items-center justify-center py-6 text-center text-muted-foreground">
                        <UserAvatar size={40} email="empty@system.local" name="N" />
                        <p className="mt-2 text-sm font-medium">No notifications yet</p>
                        <p className="text-xs">You’ll see updates here when something happens.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default NotificationsMenuContent;
