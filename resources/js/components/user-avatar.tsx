import { useInitials } from '@/hooks/use-initials';
import Avvvatars from 'avvvatars-react';
import { ComponentProps } from 'react';

type NativeAvProps = ComponentProps<typeof Avvvatars>;

type UserAvatarProps = {
    email: string;
    name?: string;
} & Omit<NativeAvProps, 'value' | 'displayValue'>;

export default function UserAvatar({ email, name, ...props }: UserAvatarProps) {
    const getInitials = useInitials();
    const displayValue = name ? getInitials(name) : getInitials(email || '');

    return <Avvvatars value={email} displayValue={displayValue} {...props} />;
}
