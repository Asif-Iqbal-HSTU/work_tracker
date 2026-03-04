import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Calendar as CalendarIcon, Link, Paperclip, Video, Plus } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Meetings', href: '/meetings' },
];

export default function Meetings() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Meetings" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto p-4 md:p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold tracking-tight bg-yellow-300 text-black px-2 py-1 inline-block rounded-sm">Meetings</h1>
                    <Button className="gap-2">
                        <Plus className="h-4 w-4" />
                        Schedule Meeting
                    </Button>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
                    <Card className="shadow-sm">
                        <CardHeader className="flex flex-row space-y-0 pb-4 justify-between items-start">
                            <div>
                                <CardTitle className="text-lg font-bold">Meeting with Mr Alex</CardTitle>
                                <p className="text-sm text-muted-foreground font-medium mt-1">Today, 2:00 PM - 3:00 PM</p>
                            </div>
                            <Button size="sm" variant="secondary" className="gap-2 bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700 dark:bg-blue-900/20 dark:text-blue-400">
                                <Link className="h-4 w-4" />
                                Google Calendar
                            </Button>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg text-sm">
                                <Video className="h-4 w-4 text-muted-foreground" />
                                <span className="text-muted-foreground">Google Meet link attached in calendar</span>
                            </div>

                            <div className="space-y-2 mt-4">
                                <label className="text-sm font-medium">Message / Notes</label>
                                <Textarea
                                    placeholder="Add meeting notes here..."
                                    className="min-h-[120px] resize-none"
                                />
                            </div>

                            <div className="pt-2 flex justify-between items-center border-t border-border/50">
                                <Button size="sm" variant="outline" className="gap-2">
                                    <Paperclip className="h-4 w-4" />
                                    Attach Document
                                </Button>
                                <Button size="sm">Save Notes</Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
