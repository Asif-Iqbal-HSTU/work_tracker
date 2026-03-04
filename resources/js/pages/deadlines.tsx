import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Bell, CalendarClock } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Deadlines & Renewals', href: '/deadlines' },
];

export default function Deadlines() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Deadlines and Renewals" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto p-4 md:p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold tracking-tight">Deadlines and Renewals</h1>
                    <Button className="gap-2">
                        <Plus className="h-4 w-4" />
                        Add Deadline
                    </Button>
                </div>

                <div className="grid gap-6">
                    <Card className="shadow-sm">
                        <CardHeader className="bg-muted/20">
                            <CardTitle className="text-lg flex items-center gap-2">
                                <CalendarClock className="h-5 w-5 text-red-500" />
                                Upcoming Tasks
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="grid divide-y divide-sidebar-border/50">
                                <div className="flex items-center justify-between p-4 hover:bg-muted/20">
                                    <div className="flex flex-col gap-1">
                                        <div className="font-semibold text-lg flex items-center gap-2">
                                            Name of the task
                                            <Badge variant="outline" className="text-red-600 border-red-200 bg-red-50">Urgent</Badge>
                                        </div>
                                        <div className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                            Deadline date: Nov 20, 2026
                                        </div>
                                    </div>
                                    <Button variant="outline" size="sm" className="gap-2">
                                        <Bell className="h-4 w-4" />
                                        Send Notification
                                    </Button>
                                </div>
                                <div className="flex items-center justify-between p-4 hover:bg-muted/20">
                                    <div className="flex flex-col gap-1">
                                        <div className="font-semibold text-lg flex items-center gap-2">
                                            Prepare Tax Returns
                                        </div>
                                        <div className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                            Deadline date: Dec 1, 2026
                                        </div>
                                    </div>
                                    <Button variant="outline" size="sm" className="gap-2">
                                        <Bell className="h-4 w-4" />
                                        Send Notification
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
