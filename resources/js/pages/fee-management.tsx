import { Head, useForm, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Plus, PoundSterling, Trash2, Pencil, X } from 'lucide-react';
import { useState } from 'react';
import { store, update, destroy } from '@/actions/App/Http/Controllers/FeeRecordController';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Fee Management', href: '/fee-management' },
];

export default function FeeManagement({ feeRecords = [] }: { feeRecords: any[] }) {
    const [isCreating, setIsCreating] = useState(false);
    const [editingRecord, setEditingRecord] = useState<any>(null);

    const { data, setData, post, put, processing, reset, errors } = useForm({
        client_name: '',
        amount: '',
        probability: 'medium',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingRecord) {
            put(update.url(editingRecord.id), {
                onSuccess: () => {
                    setEditingRecord(null);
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

    const startEdit = (record: any) => {
        setEditingRecord(record);
        setIsCreating(true);
        setData({
            client_name: record.client_name,
            amount: record.amount.toString(),
            probability: record.probability,
        });
    };

    const cancel = () => {
        setIsCreating(false);
        setEditingRecord(null);
        reset();
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this record?')) {
            router.delete(destroy.url(id));
        }
    };

    const renderTableClient = (clients: any[]) => {
        const total = clients.reduce((sum, c) => sum + Number(c.amount), 0);
        return (
            <div className="space-y-4">
                <div className="grid grid-cols-[1fr_100px_80px] gap-2 p-2 font-semibold text-muted-foreground border-b border-sidebar-border">
                    <div>Name of the client:</div>
                    <div className="text-right">Fee</div>
                    <div className="text-right">Action</div>
                </div>
                {clients.map((c) => (
                    <div key={c.id} className="grid grid-cols-[1fr_100px_80px] gap-2 p-2 items-center hover:bg-muted/50 rounded-md">
                        <div className="font-medium">{c.client_name}</div>
                        <div className="flex justify-end pr-2 font-mono">
                            <span className="bg-muted px-2 py-1 rounded-sm text-sm">£{c.amount}</span>
                        </div>
                        <div className="flex justify-end gap-1">
                            <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => startEdit(c)}>
                                <Pencil className="h-3 w-3" />
                            </Button>
                            <Button size="icon" variant="ghost" className="h-7 w-7 text-red-500 hover:text-red-700" onClick={() => handleDelete(c.id)}>
                                <Trash2 className="h-3 w-3" />
                            </Button>
                        </div>
                    </div>
                ))}
                <div className="grid grid-cols-[1fr_100px_80px] gap-2 p-3 font-bold bg-sidebar text-sidebar-foreground border-t border-sidebar-border mt-4">
                    <div>Total</div>
                    <div className="text-right pr-2">£{total}</div>
                    <div></div>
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
                    {!isCreating && (
                        <Button className="gap-2" onClick={() => setIsCreating(true)}>
                            <Plus className="h-4 w-4" />
                            Add Record
                        </Button>
                    )}
                </div>

                {isCreating && (
                    <Card className="max-w-3xl shadow-sm border-2 border-primary/20">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0">
                            <CardTitle className="text-lg">
                                {editingRecord ? 'Edit Fee Record' : 'Add New Fee Record'}
                            </CardTitle>
                            <Button variant="ghost" size="icon" onClick={cancel}>
                                <X className="h-4 w-4" />
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-3">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Client Name</label>
                                    <Input
                                        placeholder="Client name"
                                        value={data.client_name}
                                        onChange={e => setData('client_name', e.target.value)}
                                        required
                                    />
                                    {errors.client_name && <p className="text-xs text-red-500">{errors.client_name}</p>}
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Amount (£)</label>
                                    <Input
                                        type="number"
                                        step="0.01"
                                        placeholder="0.00"
                                        value={data.amount}
                                        onChange={e => setData('amount', e.target.value)}
                                        required
                                    />
                                    {errors.amount && <p className="text-xs text-red-500">{errors.amount}</p>}
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Probability</label>
                                    <select
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                        value={data.probability}
                                        onChange={e => setData('probability', e.target.value as any)}
                                    >
                                        <option value="high">High</option>
                                        <option value="medium">Medium</option>
                                        <option value="low">Low</option>
                                    </select>
                                    {errors.probability && <p className="text-xs text-red-500">{errors.probability}</p>}
                                </div>
                                <div className="md:col-span-3 flex justify-end gap-2">
                                    <Button type="button" variant="outline" onClick={cancel}>Cancel</Button>
                                    <Button type="submit" disabled={processing}>
                                        {editingRecord ? 'Update' : 'Save'} Record
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                )}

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
                                {renderTableClient(feeRecords.filter((r: any) => r.probability === 'high'))}
                            </TabsContent>
                            <TabsContent value="medium">
                                {renderTableClient(feeRecords.filter((r: any) => r.probability === 'medium'))}
                            </TabsContent>
                            <TabsContent value="low">
                                {renderTableClient(feeRecords.filter((r: any) => r.probability === 'low'))}
                            </TabsContent>
                        </CardContent>
                    </Tabs>
                </Card>
            </div>
        </AppLayout>
    );
}
