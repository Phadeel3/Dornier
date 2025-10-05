import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { AppPagination } from './Pagination';

interface Column<T> {
    key: string;
    header: React.ReactNode;
    render?: (row: T) => React.ReactNode;
    className?: string;
}

interface Paginator<T> {
    data: T[];
    links: any[];
    from: number;
    to: number;
    total: number;
}

interface DataTableProps<T> {
    data: T[] | Paginator<T>;
    columns: Column<T>[];
    rowKey: (row: T) => string | number;
    emptyMessage?: string | React.ReactNode;
}

export function DataTable<T>({ data, columns, rowKey, emptyMessage = 'No data available' }: DataTableProps<T>) {
    // Normalize rows: either plain array or paginator.data
    const rows = Array.isArray(data) ? data : data.data;

    return (
        <div>
            <Table>
                <TableHeader>
                    <TableRow>
                        {columns.map((col) => (
                            <TableHead key={col.key}>{col.header}</TableHead>
                        ))}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {rows.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={columns.length} className="py-6 text-center text-muted-foreground">
                                {emptyMessage}
                            </TableCell>
                        </TableRow>
                    ) : (
                        rows.map((row: any) => (
                            <TableRow key={rowKey(row)}>
                                {columns.map((col) => (
                                    <TableCell key={col.key} className={col.className}>
                                        {col.render ? col.render(row) : (row as any)[col.key]}
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>

            {/* Show pagination only if data is paginator */}
            {!Array.isArray(data) && data?.links && (
                <div className="mt-4 flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                        Showing {data.from} to {data.to} of {data.total} results
                    </div>
                    <div className="flex space-x-2">
                        <AppPagination links={data.links} />
                    </div>
                </div>
            )}
        </div>
    );
}
