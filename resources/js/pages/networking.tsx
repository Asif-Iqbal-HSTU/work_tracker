import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Users, Search, Linkedin, Mail } from 'lucide-react';
import { Input } from '@/components/ui/input';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Networking', href: '/networking' },
];

export default function Networking() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Networking" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto p-4 md:p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold tracking-tight bg-yellow-300 text-black px-2 py-1 inline-block rounded-sm">Networking</h1>
                    <Button className="gap-2">
                        <Plus className="h-4 w-4" />
                        Add Contact
                    </Button>
                </div>

                <div className="flex items-center gap-2 max-w-md">
                    <div className="relative flex-1">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input type="search" placeholder="Search contacts..." className="pl-8" />
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    <Card className="shadow-sm">
                        <CardHeader className="flex flex-row space-y-0 items-start justify-between pb-4">
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 flex items-center justify-center font-bold text-lg">
                                    JS
                                </div>
                                <div>
                                    <CardTitle className="text-lg">John Smith</CardTitle>
                                    <CardDescription>CEO, Example Corp</CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-sm font-medium text-muted-foreground">Met at Tech Conference 2026. Interested in our consulting services.</p>
                            <div className="flex gap-2">
                                <Button size="sm" variant="outline" className="flex-1 gap-2 border-blue-200 hover:bg-blue-50 text-blue-700">
                                    <Linkedin className="h-4 w-4" />
                                    LinkedIn
                                </Button>
                                <Button size="sm" variant="outline" className="flex-1 gap-2 border-slate-200 hover:bg-slate-50 text-slate-700">
                                    <Mail className="h-4 w-4" />
                                    Email
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
