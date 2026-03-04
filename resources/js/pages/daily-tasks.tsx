import { Head, router, useForm } from '@inertiajs/react';
import { Plus, ArrowUp, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { store, update, destroy } from '@/actions/App/Http/Controllers/TaskController';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Daily Task', href: '/daily-tasks' },
];

export default function DailyTasks({ tasks = [] }: { tasks: any[] }) {
    const todayTasks = tasks.filter(t => t.status === 'today');
    const laterTasks = tasks.filter(t => t.status === 'later');

    const updateTaskNotes = (task: any, notes: string) => {
        router.put(update.url(task.id), { notes }, { preserveScroll: true, preserveState: true });
    };

    const pushToToday = (task: any) => {
        router.put(update.url(task.id), { status: 'today' }, { preserveScroll: true, preserveState: true });
    };

    const toggleComplete = (task: any) => {
        // Just delete or mark completed
        router.delete(destroy.url(task.id), { preserveScroll: true, preserveState: true });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Daily Task" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto p-4 md:p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold tracking-tight">Daily Task</h1>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
                    {/* Today Section */}
                    <Card className="flex flex-col border-emerald-500/20 shadow-sm dark:border-emerald-500/10 h-max">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                            <CardTitle className="bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 dark:bg-emerald-500/10 px-3 py-1 rounded-md text-lg font-bold">
                                Today
                            </CardTitle>
                            <TaskAddForm status="today" />
                        </CardHeader>
                        <CardContent className="flex-1 space-y-6">
                            <TaskCategoryList title="Urgent" colorClass="text-red-500" tasks={todayTasks.filter(t => t.category === 'urgent')} onComplete={toggleComplete} onUpdateNotes={updateTaskNotes} />
                            <TaskCategoryList title="Important" colorClass="text-amber-500" tasks={todayTasks.filter(t => t.category === 'important')} onComplete={toggleComplete} onUpdateNotes={updateTaskNotes} />
                            <TaskCategoryList title="To Do" colorClass="text-blue-500" tasks={todayTasks.filter(t => t.category === 'to_do')} onComplete={toggleComplete} onUpdateNotes={updateTaskNotes} />
                        </CardContent>
                    </Card>

                    {/* Later Section */}
                    <Card className="flex flex-col shadow-sm h-max">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                            <CardTitle className="px-3 py-1 bg-muted rounded-md text-lg font-bold">
                                Later
                            </CardTitle>
                            <TaskAddForm status="later" />
                        </CardHeader>
                        <CardContent className="flex-1 space-y-4">
                            {laterTasks.length === 0 ? (
                                <p className="text-sm text-muted-foreground">No tasks scheduled for later.</p>
                            ) : (
                                <div className="space-y-4 rounded-lg bg-muted/30 p-4">
                                    {laterTasks.map(task => (
                                        <div key={task.id} className="flex items-start justify-between gap-3 group relative">
                                            <div className="flex items-start gap-3 flex-1">
                                                <Checkbox id={`task-${task.id}`} onCheckedChange={() => toggleComplete(task)} className="mt-1" />
                                                <div className="grid gap-1.5 flex-1">
                                                    <label htmlFor={`task-${task.id}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                                        {task.title}
                                                    </label>
                                                    {task.notes && (
                                                        <p className="text-xs text-muted-foreground">{task.notes}</p>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="flex">
                                                <Button size="icon" variant="ghost" onClick={() => pushToToday(task)} title="Push to Today">
                                                    <ArrowUp className="h-4 w-4 text-emerald-500" />
                                                </Button>
                                                <Button size="icon" variant="ghost" className="opacity-0 group-hover:opacity-100" onClick={() => toggleComplete(task)}>
                                                    <Trash2 className="h-4 w-4 text-red-400" />
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}

function TaskAddForm({ status }: { status: 'today' | 'later' }) {
    const [isOpen, setIsOpen] = useState(false);

    // We conditionally render the form inline
    if (!isOpen) {
        return (
            <Button size="sm" variant="outline" className="gap-1" onClick={() => setIsOpen(true)}>
                <Plus className="h-4 w-4" />
                Add Task
            </Button>
        );
    }

    return (
        <CreateTaskInline status={status} onCancel={() => setIsOpen(false)} />
    );
}

function CreateTaskInline({ status, onCancel }: { status: 'today' | 'later', onCancel: () => void }) {
    const { data, setData, post, processing, reset } = useForm({
        title: '',
        category: 'to_do',
        status: status,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(store.url(), {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                onCancel();
            }
        });
    };

    return (
        <form onSubmit={submit} className="flex flex-col gap-2 max-w-[200px]">
            <Input
                autoFocus
                placeholder="Task title..."
                value={data.title}
                onChange={e => setData('title', e.target.value)}
                className="h-8"
                required
            />
            {status === 'today' && (
                <select
                    className="flex h-8 w-full rounded-md border border-input bg-background px-3 py-1 text-xs shadow-sm"
                    value={data.category}
                    onChange={e => setData('category', e.target.value as any)}
                >
                    <option value="urgent">Urgent</option>
                    <option value="important">Important</option>
                    <option value="to_do">To Do</option>
                </select>
            )}
            <div className="flex gap-1">
                <Button size="sm" type="submit" disabled={processing || !data.title} className="flex-1 h-7 text-xs">Save</Button>
                <Button size="sm" type="button" variant="ghost" onClick={onCancel} className="flex-1 h-7 text-xs">Cancel</Button>
            </div>
        </form>
    );
}

function TaskCategoryList({ title, colorClass, tasks, onComplete, onUpdateNotes }: any) {
    if (tasks.length === 0) return null;

    return (
        <div className="space-y-3">
            <h3 className={`font-semibold text-sm uppercase tracking-wider ${colorClass}`}>{title}</h3>
            <div className="space-y-4 rounded-lg bg-muted/30 p-4">
                {tasks.map((task: any) => (
                    <div key={task.id} className="flex items-start gap-3 group relative">
                        <Checkbox id={`task-${task.id}`} onCheckedChange={() => onComplete(task)} className="mt-1" />
                        <div className="grid gap-1.5 flex-1">
                            <label htmlFor={`task-${task.id}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                {task.title}
                            </label>
                            <Input
                                placeholder="Small Message box..."
                                defaultValue={task.notes || ''}
                                onBlur={(e) => {
                                    if (e.target.value !== task.notes) onUpdateNotes(task, e.target.value);
                                }}
                                className="h-8 bg-background border-transparent hover:border-border focus:border-border transition-colors opacity-70 hover:opacity-100 focus:opacity-100 text-xs mt-1"
                            />
                        </div>
                        <Button size="icon" variant="ghost" className="absolute right-0 top-0 opacity-0 group-hover:opacity-100" onClick={() => onComplete(task)}>
                            <Trash2 className="h-4 w-4 text-red-400" />
                        </Button>
                    </div>
                ))}
            </div>
        </div>
    );
}
