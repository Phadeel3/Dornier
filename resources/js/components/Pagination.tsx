import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from '@/components/ui/pagination';

interface PaginationProps {
    links: {
        url: string | null;
        label: string;
        active: boolean;
    }[];
}

export function AppPagination({ links }: PaginationProps) {
    if (!links || links.length === 0) return null;

    return (
        <Pagination>
            <PaginationContent>
                {links.map((link, i) => {
                    if (link.label.includes('...')) {
                        return (
                            <PaginationItem key={i}>
                                <PaginationEllipsis />
                            </PaginationItem>
                        );
                    }
                    if (link.label.includes('Previous')) {
                        return (
                            <PaginationItem key={i}>
                                <PaginationPrevious size={'default'} isActive={!!link.url} href={link.url ?? '#'} />
                            </PaginationItem>
                        );
                    }
                    if (link.label.includes('Next')) {
                        return (
                            <PaginationItem key={i}>
                                <PaginationNext size="default" isActive={!!link.url} href={link.url ?? '#'} />
                            </PaginationItem>
                        );
                    }
                    return (
                        <PaginationItem key={i}>
                            <PaginationLink size="default" isActive={link.active} href={link.url ?? '#'}>
                                <div dangerouslySetInnerHTML={{ __html: link.label }} />
                            </PaginationLink>
                        </PaginationItem>
                    );
                })}
            </PaginationContent>
        </Pagination>
    );
}
