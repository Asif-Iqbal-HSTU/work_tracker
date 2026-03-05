import { Head, useForm, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Plus, Bell, CalendarClock, Trash2, Pencil, X } from 'lucide-react';
import { useState } from 'react';
import { store, update, destroy } from '@/actions/App/Http/Controllers/DeadlineController';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Deadlines & Renewals', href: '/deadlines' },
];

export default function Deadlines({ deadlines = [] }: { deadlines: any[] }) {
    const [isCreating, setIsCreating] = useState(false);
    const [editingDeadline, setEditingDeadline] = useState<any>(null);

    const { data, setData, post, put, processing, reset, errors } = useForm({
        task_name: '',
        deadline_date: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingDeadline) {
            put(update.url(editingDeadline.id), {
                onSuccess: () => {
                    setEditingDeadline(null);
                    setIsCreating(false);
                    reset();
                },
            });
        } else {
            post(store.url(), {
                onSuccess: () => {
                    setIsCreating(false);
                    reset();
                },
            });
        }
    };

    const startEdit = (deadline: any) => {
        setEditingDeadline(deadline);
        setIsCreating(true);
        setData({
            task_name: deadline.task_name,
            deadline_date: deadline.deadline_date.split('T')[0],
        });
    };

    const cancel = () => {
        setIsCreating(false);
        setEditingDeadline(null);
        reset();
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this deadline?')) {
            router.delete(destroy.url(id));
        }
    };

    const toggleNotification = (deadline: any) => {
        router.put(update.url(deadline.id), {
            notification_sent: !deadline.notification_sent,
        }, { preserveScroll: true });
    };
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Deadlines and Renewals" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto p-4 md:p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold tracking-tight">Deadlines and Renewals</h1>
                    {!isCreating && (
                        <Button className="gap-2" onClick={() => setIsCreating(true)}>
                            <Plus className="h-4 w-4" />
                            Add Deadline
                        </Button>
                    )}
                </div>

                {isCreating && (
                    <Card className="shadow-sm border-2 border-primary/20 max-w-2xl">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0">
                            <CardTitle className="text-lg">
                                {editingDeadline ? 'Edit Deadline' : 'Add New Deadline'}
                            </CardTitle>
                            <Button variant="ghost" size="icon" onClick={cancel}>
                                <X className="h-4 w-4" />
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Task Name</label>
                                        <Input
                                            placeholder="e.g. Tax Returns"
                                            value={data.task_name}
                                            onChange={e => setData('task_name', e.target.value)}
                                            required
                                        />
                                        {errors.task_name && <p className="text-xs text-red-500">{errors.task_name}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Deadline Date</label>
                                        <Input
                                            type="date"
                                            value={data.deadline_date}
                                            onChange={e => setData('deadline_date', e.target.value)}
                                            required
                                        />
                                        {errors.deadline_date && <p className="text-xs text-red-500">{errors.deadline_date}</p>}
                                    </div>
                                </div>
                                <div className="flex justify-end gap-2">
                                    <Button type="button" variant="outline" onClick={cancel}>Cancel</Button>
                                    <Button type="submit" disabled={processing}>
                                        {editingDeadline ? 'Update' : 'Save'} Deadline
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                )}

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
                                {deadlines.length === 0 && (
                                    <div className="p-8 text-center text-muted-foreground">
                                        No deadlines recorded.
                                    </div>
                                )}
                                {deadlines.map((deadline) => (
                                    <div key={deadline.id} className="flex items-center justify-between p-4 hover:bg-muted/20 group">
                                        <div className="flex flex-col gap-1">
                                            <div className="font-semibold text-lg flex items-center gap-2">
                                                {deadline.task_name}
                                                {new Date(deadline.deadline_date) < new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) && (
                                                    <Badge variant="outline" className="text-red-600 border-red-200 bg-red-50">Urgent</Badge>
                                                )}
                                            </div>
                                            <div className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                                Deadline date: {new Date(deadline.deadline_date).toLocaleDateString()}
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Button
                                                variant={deadline.notification_sent ? "default" : "outline"}
                                                size="sm"
                                                className="gap-2"
                                                onClick={() => toggleNotification(deadline)}
                                            >
                                                <Bell className={`h-4 w-4 ${deadline.notification_sent ? 'fill-current' : ''}`} />
                                                {deadline.notification_sent ? 'Sent' : 'Send Notification'}
                                            </Button>
                                            <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => startEdit(deadline)}>
                                                <Pencil className="h-4 w-4" />
                                            </Button>
                                            <Button size="icon" variant="ghost" className="h-8 w-8 text-red-500" onClick={() => handleDelete(deadline.id)}>
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
