import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Plus, Lightbulb } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Ideas', href: '/ideas' },
];

export default function Ideas() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Ideas" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto p-4 md:p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold tracking-tight bg-yellow-300 text-black px-2 py-1 inline-block rounded-sm">Ideas Database</h1>
                    <Button className="gap-2">
                        <Plus className="h-4 w-4" />
                        New Idea
                    </Button>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    <Card className="shadow-sm border-dashed border-2 bg-muted/20 hover:bg-muted/50 transition-colors cursor-pointer w-full flex items-center justify-center min-h-[250px]">
                        <div className="text-center">
                            <Plus className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                            <h3 className="font-medium text-lg text-muted-foreground">Add New Idea</h3>
                        </div>
                    </Card>

                    <Card className="shadow-sm">
                        <CardHeader className="bg-amber-50 dark:bg-amber-900/10 border-b border-border/50">
                            <CardTitle className="text-lg flex items-center gap-2">
                                <Lightbulb className="h-5 w-5 text-amber-500" />
                                Marketing Campaign Q4
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 space-y-4">
                            <p className="text-sm text-muted-foreground">Focus on email marketing for existing clients. Offer a 10% discount on early renewals.</p>
                            <div className="pt-2 border-t border-border/50 flex justify-end">
                                <Button size="sm" variant="ghost">Edit</Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
