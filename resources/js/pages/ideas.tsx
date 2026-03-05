import { Head, useForm, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Plus, Lightbulb, Trash2, Pencil, X } from 'lucide-react';
import { useState } from 'react';
import { store, update, destroy } from '@/actions/App/Http/Controllers/IdeaController';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Ideas', href: '/ideas' },
];

export default function Ideas({ ideas = [] }: { ideas: any[] }) {
    const [isCreating, setIsCreating] = useState(false);
    const [editingIdea, setEditingIdea] = useState<any>(null);

    const { data, setData, post, put, processing, reset, errors } = useForm({
        title: '',
        description: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingIdea) {
            put(update.url(editingIdea.id), {
                onSuccess: () => {
                    setEditingIdea(null);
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

    const startEdit = (idea: any) => {
        setEditingIdea(idea);
        setIsCreating(true);
        setData({
            title: idea.title,
            description: idea.description || '',
        });
    };

    const cancel = () => {
        setIsCreating(false);
        setEditingIdea(null);
        reset();
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this idea?')) {
            router.delete(destroy.url(id));
        }
    };
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Ideas" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto p-4 md:p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold tracking-tight bg-yellow-300 text-black px-2 py-1 inline-block rounded-sm">Ideas Database</h1>
                    {!isCreating && (
                        <Button className="gap-2" onClick={() => setIsCreating(true)}>
                            <Plus className="h-4 w-4" />
                            New Idea
                        </Button>
                    )}
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {isCreating && (
                        <Card className="shadow-sm border-2 border-primary/20">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0">
                                <CardTitle className="text-lg">
                                    {editingIdea ? 'Edit Idea' : 'Add New Idea'}
                                </CardTitle>
                                <Button variant="ghost" size="icon" onClick={cancel}>
                                    <X className="h-4 w-4" />
                                </Button>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="space-y-2">
                                        <Input
                                            placeholder="Idea title"
                                            value={data.title}
                                            onChange={e => setData('title', e.target.value)}
                                            required
                                        />
                                        {errors.title && <p className="text-xs text-red-500">{errors.title}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <Textarea
                                            placeholder="Description (optional)"
                                            value={data.description}
                                            onChange={e => setData('description', e.target.value)}
                                            className="min-h-[100px]"
                                        />
                                    </div>
                                    <div className="flex gap-2">
                                        <Button type="submit" className="flex-1" disabled={processing}>
                                            {editingIdea ? 'Update' : 'Save'} Idea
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
                            className="shadow-sm border-dashed border-2 bg-muted/20 hover:bg-muted/50 transition-colors cursor-pointer w-full flex items-center justify-center min-h-[250px]"
                            onClick={() => setIsCreating(true)}
                        >
                            <div className="text-center">
                                <Plus className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                                <h3 className="font-medium text-lg text-muted-foreground">Add New Idea</h3>
                            </div>
                        </Card>
                    )}

                    {ideas.map((idea) => (
                        <Card key={idea.id} className="shadow-sm group relative">
                            <CardHeader className="bg-amber-50 dark:bg-amber-900/10 border-b border-border/50">
                                <CardTitle className="text-lg flex items-center gap-2">
                                    <Lightbulb className="h-5 w-5 text-amber-500" />
                                    {idea.title}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-4 space-y-4">
                                <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                                    {idea.description || 'No description provided.'}
                                </p>
                                <div className="pt-2 border-t border-border/50 flex justify-end gap-2">
                                    <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => startEdit(idea)}>
                                        <Pencil className="h-4 w-4" />
                                    </Button>
                                    <Button size="icon" variant="ghost" className="h-8 w-8 text-red-500 hover:text-red-700 hover:bg-red-50" onClick={() => handleDelete(idea.id)}>
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </AppLayout>
    );
}
