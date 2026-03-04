import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Plus, User, MessageSquare } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Potential Clients', href: '/potential-clients' },
];

export default function PotentialClients() {
    const clients = [
        { name: 'Client 1', status: 'Highly likely', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
        { name: 'Client 2', status: 'Likely', statusColor: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' },
        { name: 'Client 3', status: 'Probably', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Potential Clients" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto p-4 md:p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold tracking-tight bg-yellow-300 text-black px-2 py-1 inline-block rounded-sm">Potential Clients</h1>
                    <Button className="gap-2">
                        <Plus className="h-4 w-4" />
                        Add Client
                    </Button>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {clients.map((client, i) => (
                        <Card key={i} className="shadow-sm">
                            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                                        <User className="h-4 w-4" />
                                    </div>
                                    <CardTitle className="text-lg">{client.name}</CardTitle>
                                </div>
                                <Badge variant="secondary" className={client.statusColor}>{client.status}</Badge>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <CardDescription>Notes and Communication</CardDescription>

                                <div className="space-y-2 mt-2">
                                    <div className="relative">
                                        <MessageSquare className="absolute top-2 left-2.5 h-4 w-4 text-muted-foreground" />
                                        <Textarea
                                            placeholder="Write a message or note..."
                                            className="min-h-[100px] pl-9 resize-none bg-muted/40"
                                        />
                                    </div>
                                    <div className="flex justify-end">
                                        <Button size="sm">Save Note</Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </AppLayout>
    );
}
