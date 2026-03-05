import { Head, useForm, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Plus, User, MessageSquare, Trash2, Pencil, X } from 'lucide-react';
import { useState } from 'react';
import { store, update, destroy } from '@/actions/App/Http/Controllers/PotentialClientController';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Potential Clients', href: '/potential-clients' },
];

export default function PotentialClients({ clients = [] }: { clients: any[] }) {
    const [isCreating, setIsCreating] = useState(false);
    const [editingClient, setEditingClient] = useState<any>(null);

    const { data, setData, post, put, processing, reset, errors } = useForm({
        name: '',
        status: 'probably',
        notes: '',
    });

    const statusColors: any = {
        'highly_likely': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
        'likely': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
        'probably': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    };

    const statusLabels: any = {
        'highly_likely': 'Highly likely',
        'likely': 'Likely',
        'probably': 'Probably',
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingClient) {
            put(update.url(editingClient.id), {
                onSuccess: () => {
                    setEditingClient(null);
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

    const startEdit = (client: any) => {
        setEditingClient(client);
        setIsCreating(true);
        setData({
            name: client.name,
            status: client.status,
            notes: client.notes || '',
        });
    };

    const cancel = () => {
        setIsCreating(false);
        setEditingClient(null);
        reset();
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this client?')) {
            router.delete(destroy.url(id));
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Potential Clients" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto p-4 md:p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold tracking-tight bg-yellow-300 text-black px-2 py-1 inline-block rounded-sm">Potential Clients</h1>
                    {!isCreating && (
                        <Button className="gap-2" onClick={() => setIsCreating(true)}>
                            <Plus className="h-4 w-4" />
                            Add Client
                        </Button>
                    )}
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {isCreating && (
                        <Card className="shadow-sm border-2 border-primary/20 lg:col-span-1">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0">
                                <CardTitle className="text-lg">
                                    {editingClient ? 'Edit Client' : 'Add New Client'}
                                </CardTitle>
                                <Button variant="ghost" size="icon" onClick={cancel}>
                                    <X className="h-4 w-4" />
                                </Button>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Client Name</label>
                                        <Input
                                            placeholder="Client name"
                                            value={data.name}
                                            onChange={e => setData('name', e.target.value)}
                                            required
                                        />
                                        {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Status</label>
                                        <select
                                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                            value={data.status}
                                            onChange={e => setData('status', e.target.value as any)}
                                        >
                                            <option value="highly_likely">Highly Likely</option>
                                            <option value="likely">Likely</option>
                                            <option value="probably">Probably</option>
                                        </select>
                                        {errors.status && <p className="text-xs text-red-500">{errors.status}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Notes</label>
                                        <Textarea
                                            placeholder="Notes and Communication..."
                                            value={data.notes}
                                            onChange={e => setData('notes', e.target.value)}
                                            className="min-h-[100px] resize-none"
                                        />
                                    </div>
                                    <div className="flex gap-2">
                                        <Button type="submit" className="flex-1" disabled={processing}>
                                            {editingClient ? 'Update' : 'Save'} Client
                                        </Button>
                                        <Button type="button" variant="outline" onClick={cancel}>
                                            Cancel
                                        </Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    )}

                    {!isCreating && (
                        <Card
                            className="shadow-sm border-dashed border-2 bg-muted/20 hover:bg-muted/50 transition-colors cursor-pointer w-full flex items-center justify-center min-h-[200px]"
                            onClick={() => setIsCreating(true)}
                        >
                            <div className="text-center">
                                <Plus className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                                <h3 className="font-medium text-lg text-muted-foreground">Add Client</h3>
                            </div>
                        </Card>
                    )}

                    {clients.map((client) => (
                        <Card key={client.id} className="shadow-sm relative group">
                            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                                        <User className="h-4 w-4" />
                                    </div>
                                    <CardTitle className="text-lg">{client.name}</CardTitle>
                                </div>
                                <Badge variant="secondary" className={statusColors[client.status] || ''}>
                                    {statusLabels[client.status] || client.status}
                                </Badge>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <CardDescription>Notes and Communication</CardDescription>

                                <div className="space-y-2 mt-2">
                                    <div className="relative">
                                        <MessageSquare className="absolute top-2 left-2.5 h-4 w-4 text-muted-foreground" />
                                        <div className="min-h-[100px] pl-9 pr-3 py-2 text-sm bg-muted/40 rounded-md whitespace-pre-wrap border border-transparent">
                                            {client.notes || 'No notes yet.'}
                                        </div>
                                    </div>
                                    <div className="flex justify-end gap-2 pt-2 border-t border-border/50">
                                        <Button size="sm" variant="ghost" onClick={() => startEdit(client)}>
                                            <Pencil className="h-4 w-4 mr-2" />
                                            Edit
                                        </Button>
                                        <Button size="sm" variant="ghost" className="text-red-500 hover:text-red-700 hover:bg-red-50" onClick={() => handleDelete(client.id)}>
                                            <Trash2 className="h-4 w-4 mr-2" />
                                            Delete
                                        </Button>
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
