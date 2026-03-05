import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
    CheckCircle2,
    Users,
    Lightbulb,
    Calendar,
    PoundSterling,
    Clock,
    ArrowRight,
    TrendingUp,
    LayoutDashboard,
    Briefcase,
    Plus
} from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
];

interface DashboardProps {
    stats: {
        tasks: { today: number; later: number };
        meetings: number;
        ideas: number;
        potential_clients: number;
        fees: { total: number; high_prob: number };
        deadlines: number;
        contacts: number;
    }
}

export default function Dashboard({ stats }: DashboardProps) {
    const statCards = [
        {
            title: 'Daily Tasks',
            value: stats?.tasks?.today ?? 0,
            subValue: `${stats?.tasks?.later ?? 0} pending for later`,
            icon: CheckCircle2,
            color: 'text-green-600',
            bgColor: 'bg-green-100 dark:bg-green-900/20',
            href: '/daily-tasks',
            description: 'Manage your urgent and important tasks'
        },
        {
            title: 'Meetings',
            value: stats?.meetings ?? 0,
            icon: Calendar,
            color: 'text-blue-600',
            bgColor: 'bg-blue-100 dark:bg-blue-900/20',
            href: '/meetings',
            description: 'Upcoming schedules and discussions'
        },
        {
            title: 'Potential Clients',
            value: stats?.potential_clients ?? 0,
            icon: Users,
            color: 'text-purple-600',
            bgColor: 'bg-purple-100 dark:bg-purple-900/20',
            href: '/potential-clients',
            description: 'Lead tracking and conversions'
        },
        {
            title: 'Ideas Database',
            value: stats?.ideas ?? 0,
            icon: Lightbulb,
            color: 'text-amber-600',
            bgColor: 'bg-amber-100 dark:bg-amber-900/20',
            href: '/ideas',
            description: 'Store and nurture your creative thoughts'
        },
        {
            title: 'Fee Management',
            value: `£${stats?.fees?.total ?? 0}`,
            subValue: `£${stats?.fees?.high_prob ?? 0} high probability`,
            icon: PoundSterling,
            color: 'text-emerald-600',
            bgColor: 'bg-emerald-100 dark:bg-emerald-900/20',
            href: '/fee-management',
            description: 'Revenue tracking and forecasting'
        },
        {
            title: 'Deadlines',
            value: stats?.deadlines ?? 0,
            icon: Clock,
            color: 'text-red-600',
            bgColor: 'bg-red-100 dark:bg-red-900/20',
            href: '/deadlines',
            description: 'Critical timelines and renewals'
        },
        {
            title: 'Networking',
            value: stats?.contacts ?? 0,
            icon: Briefcase,
            color: 'text-indigo-600',
            bgColor: 'bg-indigo-100 dark:bg-indigo-900/20',
            href: '/networking',
            description: 'Manage your professional connections'
        }
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="p-6 space-y-8 animate-in fade-in duration-500">
                <header className="flex flex-col gap-2">
                    <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                        Aura Work Tracker
                    </h1>
                    <p className="text-muted-foreground">Welcome back! Here's what's happening today across your projects.</p>
                </header>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {statCards.map((card, i) => (
                        <Card key={i} className="group hover:shadow-lg transition-all border-sidebar-border/50 overflow-hidden">
                            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                                <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
                                <div className={`p-2 rounded-lg ${card.bgColor} ${card.color}`}>
                                    <card.icon className="h-4 w-4" />
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{card.value}</div>
                                {card.subValue && (
                                    <p className="text-xs text-muted-foreground mt-1">{card.subValue}</p>
                                )}
                                <CardDescription className="mt-2 text-xs line-clamp-1">{card.description}</CardDescription>
                                <Link
                                    href={card.href}
                                    className="mt-4 flex items-center text-xs font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    Go to section <ArrowRight className="ml-1 h-3 w-3" />
                                </Link>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    <Card className="border-sidebar-border/50">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <TrendingUp className="h-5 w-5 text-primary" />
                                Performance Overview
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="h-[200px] flex items-center justify-center border-t border-sidebar-border/30">
                            <div className="text-center space-y-2">
                                <LayoutDashboard className="h-10 w-10 mx-auto text-muted-foreground/30" />
                                <p className="text-sm text-muted-foreground">Detailed analytics coming soon...</p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-sidebar-border/50 bg-primary/5 dark:bg-primary/10">
                        <CardHeader>
                            <CardTitle>Quick Actions</CardTitle>
                            <CardDescription>Common tasks you might want to perform</CardDescription>
                        </CardHeader>
                        <CardContent className="grid grid-cols-2 gap-3">
                            <Link href="/daily-tasks" className="p-3 bg-background rounded-xl border border-sidebar-border/50 hover:border-primary/50 transition-colors text-sm font-medium flex items-center gap-2">
                                <Plus className="h-4 w-4" /> Add Task
                            </Link>
                            <Link href="/meetings" className="p-3 bg-background rounded-xl border border-sidebar-border/50 hover:border-primary/50 transition-colors text-sm font-medium flex items-center gap-2">
                                <Calendar className="h-4 w-4" /> Schedule Meeting
                            </Link>
                            <Link href="/fee-management" className="p-3 bg-background rounded-xl border border-sidebar-border/50 hover:border-primary/50 transition-colors text-sm font-medium flex items-center gap-2">
                                <PoundSterling className="h-4 w-4" /> Record Fee
                            </Link>
                            <Link href="/networking" className="p-3 bg-background rounded-xl border border-sidebar-border/50 hover:border-primary/50 transition-colors text-sm font-medium flex items-center gap-2">
                                <Users className="h-4 w-4" /> New Contact
                            </Link>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
