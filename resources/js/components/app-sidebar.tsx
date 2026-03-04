import { Link, usePage, router } from '@inertiajs/react';
import {
    BookOpen,
    FolderGit2,
    LayoutGrid,
    ListTodo,
    CalendarDays,
    UserPlus,
    Lightbulb,
    CreditCard,
    Clock,
    Network,
    Building2,
    ChevronDown
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { dashboard } from '@/routes';
import { default as changeCompany } from '@/actions/App/Http/Controllers/CompanySwitchController';
import type { NavItem } from '@/types';
import type { SharedData } from '@/types';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Daily Task',
        href: '/daily-tasks',
        icon: ListTodo,
    },
    {
        title: 'Meetings',
        href: '/meetings',
        icon: CalendarDays,
    },
    {
        title: 'Potential Clients',
        href: '/potential-clients',
        icon: UserPlus,
    },
    {
        title: 'Ideas',
        href: '/ideas',
        icon: Lightbulb,
    },
    {
        title: 'Fee Management',
        href: '/fee-management',
        icon: CreditCard,
    },
    {
        title: 'Deadlines/Renewal',
        href: '/deadlines',
        icon: Clock,
    },
    {
        title: 'Networking',
        href: '/networking',
        icon: Network,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/laravel/react-starter-kit',
        icon: FolderGit2,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpen,
    },
];

export function AppSidebar() {
    const { companies = [], activeCompany } = usePage<SharedData>().props;

    const handleCompanyChange = (companyId: number) => {
        router.post(changeCompany.url(companyId));
    };

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>

                    {companies.length > 0 && (
                        <SidebarMenuItem className="mt-2">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <SidebarMenuButton size="lg" className="w-full justify-between border dark:border-sidebar-border h-12">
                                        <div className="flex items-center gap-2 text-left text-sm leading-tight">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                                <Building2 className="h-4 w-4" />
                                            </div>
                                            <div className="grid flex-1">
                                                <span className="truncate font-medium">{activeCompany?.name || 'Select Company'}</span>
                                                <span className="truncate text-xs text-muted-foreground">Select Company</span>
                                            </div>
                                        </div>
                                        <ChevronDown className="h-4 w-4 opacity-50" />
                                    </SidebarMenuButton>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-56" align="start">
                                    {companies.map((c: any) => (
                                        <DropdownMenuItem key={c.id} onClick={() => handleCompanyChange(c.id)}>
                                            {c.name}
                                        </DropdownMenuItem>
                                    ))}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </SidebarMenuItem>
                    )}
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
