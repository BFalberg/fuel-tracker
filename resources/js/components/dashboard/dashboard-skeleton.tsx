import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

/** Holds the dashboard's layout while its deferred stats load. */
export default function DashboardSkeleton() {
    return (
        <div className="flex flex-col gap-4">
            <Skeleton className="h-11 w-full" />
            <Card>
                <CardHeader className="gap-3 pb-2">
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-6 w-32" />
                </CardHeader>
                <CardContent>
                    <Skeleton className="h-52 w-full" />
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="pb-1">
                    <Skeleton className="h-3 w-24" />
                </CardHeader>
                <CardContent className="space-y-1">
                    <Skeleton className="h-9 w-40" />
                    <Skeleton className="h-3 w-28" />
                </CardContent>
            </Card>
            <div className="grid grid-cols-2 gap-3">
                {[0, 1, 2, 3].map((i) => (
                    <Card key={i}>
                        <CardHeader className="pb-1">
                            <Skeleton className="h-3 w-16" />
                        </CardHeader>
                        <CardContent className="space-y-1">
                            <Skeleton className="h-5 w-20" />
                            <Skeleton className="h-3 w-24" />
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
