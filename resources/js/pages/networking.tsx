import { Head, useForm, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Plus, User, Mail, Phone, MapPin, Trash2, Pencil, X } from 'lucide-react';
import { useState } from 'react';
import { store, update, destroy } from '@/actions/App/Http/Controllers/ContactController';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Networking', href: '/networking' },
];

export default function Networking({ contacts = [] }: { contacts: any[] }) {
    const [isCreating, setIsCreating] = useState(false);
    const [editingContact, setEditingContact] = useState<any>(null);

    const { data, setData, post, put, processing, reset, errors } = useForm({
        name: '',
        position: '',
        company_name: '',
        phone: '',
        email: '',
        address: '',
        notes: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingContact) {
            put(update.url(editingContact.id), {
                onSuccess: () => {
                    setEditingContact(null);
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

    const startEdit = (contact: any) => {
        setEditingContact(contact);
        setIsCreating(true);
        setData({
            name: contact.name,
            position: contact.position || '',
            company_name: contact.company_name || '',
            phone: contact.phone || '',
            email: contact.email || '',
            address: contact.address || '',
            notes: contact.notes || '',
        });
    };

    const cancel = () => {
        setIsCreating(false);
        setEditingContact(null);
        reset();
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this contact?')) {
            router.delete(destroy.url(id));
        }
    };
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Networking" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto p-4 md:p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold tracking-tight bg-yellow-300 text-black px-2 py-1 inline-block rounded-sm font-mono uppercase italic">Networking Database</h1>
                    {!isCreating && (
                        <Button className="gap-2" onClick={() => setIsCreating(true)}>
                            <Plus className="h-4 w-4" />
                            Add Contact
                        </Button>
                    )}
                </div>

                {isCreating && (
                    <Card className="shadow-sm border-2 border-primary/20 max-w-4xl">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0">
                            <CardTitle className="text-lg">
                                {editingContact ? 'Edit Contact' : 'Add New Contact'}
                            </CardTitle>
                            <Button variant="ghost" size="icon" onClick={cancel}>
                                <X className="h-4 w-4" />
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase text-muted-foreground">Name</label>
                                        <Input
                                            placeholder="Contact Name"
                                            value={data.name}
                                            onChange={e => setData('name', e.target.value)}
                                            required
                                        />
                                        {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase text-muted-foreground">Position</label>
                                        <Input
                                            placeholder="Job Title"
                                            value={data.position}
                                            onChange={e => setData('position', e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase text-muted-foreground">Company</label>
                                        <Input
                                            placeholder="Company Name"
                                            value={data.company_name}
                                            onChange={e => setData('company_name', e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase text-muted-foreground">Phone</label>
                                        <Input
                                            placeholder="Phone Number"
                                            value={data.phone}
                                            onChange={e => setData('phone', e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase text-muted-foreground">Email</label>
                                        <Input
                                            type="email"
                                            placeholder="Email Address"
                                            value={data.email}
                                            onChange={e => setData('email', e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase text-muted-foreground">Address</label>
                                        <Input
                                            placeholder="Office/Home Address"
                                            value={data.address}
                                            onChange={e => setData('address', e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold uppercase text-muted-foreground">Notes</label>
                                    <Textarea
                                        placeholder="Meeting notes, interests, follows ups..."
                                        value={data.notes}
                                        onChange={e => setData('notes', e.target.value)}
                                        className="min-h-[100px]"
                                    />
                                </div>
                                <div className="flex justify-end gap-2">
                                    <Button type="button" variant="outline" onClick={cancel}>Cancel</Button>
                                    <Button type="submit" disabled={processing}>
                                        {editingContact ? 'Update' : 'Save'} Contact
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                )}

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {contacts.length === 0 && !isCreating && (
                        <div className="col-span-full py-12 text-center text-muted-foreground border-2 border-dashed rounded-lg">
                            No contacts found. Add your first connection!
                        </div>
                    )}
                    {contacts.map((contact) => (
                        <Card key={contact.id} className="shadow-sm border-sidebar-border/50 hover:shadow-md transition-shadow group relative">
                            <CardHeader className="flex flex-row items-center gap-4 pb-2">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                                    {contact.name.charAt(0)}
                                </div>
                                <div className="flex flex-col">
                                    <CardTitle className="text-xl">{contact.name}</CardTitle>
                                    <div className="text-sm font-medium text-muted-foreground">
                                        {contact.position}{contact.company_name ? ` at ${contact.company_name}` : ''}
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4 pt-4 border-t border-sidebar-border/50">
                                <div className="space-y-2">
                                    {contact.phone && (
                                        <div className="flex items-center gap-2 text-sm">
                                            <Phone className="h-4 w-4 text-muted-foreground" />
                                            {contact.phone}
                                        </div>
                                    )}
                                    {contact.email && (
                                        <div className="flex items-center gap-2 text-sm italic underline decoration-muted-foreground/30 underline-offset-4">
                                            <Mail className="h-4 w-4 text-muted-foreground" />
                                            {contact.email}
                                        </div>
                                    )}
                                    {contact.address && (
                                        <div className="flex items-center gap-2 text-sm">
                                            <MapPin className="h-4 w-4 text-muted-foreground" />
                                            {contact.address}
                                        </div>
                                    )}
                                </div>

                                {contact.notes && (
                                    <div className="bg-muted/50 p-3 rounded-md text-sm border-l-4 border-primary/20">
                                        <p className="font-semibold text-[10px] uppercase text-muted-foreground mb-1">Observation Notes</p>
                                        <p className="whitespace-pre-wrap">{contact.notes}</p>
                                    </div>
                                )}
                            </CardContent>
                            <CardFooter className="flex justify-end gap-2 pt-0 pb-4 pr-4">
                                <Button size="icon" variant="ghost" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => startEdit(contact)}>
                                    <Pencil className="h-4 w-4" />
                                </Button>
                                <Button size="icon" variant="ghost" className="h-8 w-8 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => handleDelete(contact.id)}>
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </AppLayout>
    );
}
