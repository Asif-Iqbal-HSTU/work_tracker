import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, PoundSterling } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Fee Management', href: '/fee-management' },
];

export default function FeeManagement() {
    const renderTableClient = (clients: { name: string, fee: number }[]) => {
        const total = clients.reduce((sum, c) => sum + c.fee, 0);
        return (
            <div className="space-y-4">
                <div className="grid grid-cols-[1fr_100px] gap-2 p-2 font-semibold text-muted-foreground border-b border-sidebar-border">
                    <div>Name of the client:</div>
                    <div className="text-right">Fee</div>
                </div>
                {clients.map((c, idx) => (
                    <div key={idx} className="grid grid-cols-[1fr_100px] gap-2 p-2 items-center hover:bg-muted/50 rounded-md">
                        <div className="font-medium">{c.name}</div>
                        <div className="flex justify-end pr-2 font-mono">
                            <span className="bg-muted px-2 py-1 rounded-sm text-sm">£{c.fee}</span>
                        </div>
                    </div>
                ))}
                <div className="grid grid-cols-[1fr_100px] gap-2 p-3 font-bold bg-sidebar text-sidebar-foreground border-t border-sidebar-border mt-4">
                    <div>Total</div>
                    <div className="text-right pr-2">£{total}</div>
                </div>
            </div>
        );
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Fee Management" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto p-4 md:p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold tracking-tight bg-yellow-300 text-black px-2 py-1 inline-block rounded-sm">Fee Management</h1>
                    <Button className="gap-2">
                        <Plus className="h-4 w-4" />
                        Add Record
                    </Button>
                </div>

                <Card className="max-w-3xl shadow-sm">
                    <Tabs defaultValue="high">
                        <CardHeader className="border-b border-sidebar-border/50 pb-4">
                            <TabsList className="grid w-full grid-cols-3">
                                <TabsTrigger value="high">High Probability</TabsTrigger>
                                <TabsTrigger value="medium">Medium</TabsTrigger>
                                <TabsTrigger value="low">Low</TabsTrigger>
                            </TabsList>
                        </CardHeader>
                        <CardContent className="pt-6">
                            <TabsContent value="high">
                                {renderTableClient([
                                    { name: 'Client 1', fee: 50 },
                                    { name: 'Client 2', fee: 50 },
                                    { name: 'Client 3', fee: 50 }
                                ])}
                            </TabsContent>
                            <TabsContent value="medium">
                                {renderTableClient([
                                    { name: 'Client 4', fee: 150 },
                                    { name: 'Client 5', fee: 75 }
                                ])}
                            </TabsContent>
                            <TabsContent value="low">
                                {renderTableClient([
                                    { name: 'Client 6', fee: 200 }
                                ])}
                            </TabsContent>
                        </CardContent>
                    </Tabs>
                </Card>
            </div>
        </AppLayout>
    );
}
