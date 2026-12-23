import { Bell, CalendarDays, ChartNoAxesCombined, ClipboardList, CreditCard, FileText, GraduationCap, Layers3, LayoutDashboard, ReceiptText, Settings2, Tags, Users, Wallet } from "lucide-react";
import type { LucideIcon } from "lucide-react";
export type NavItem={label:string;href:string;icon:LucideIcon;description:string;group?:string;badge?:string};
export const primaryNavigation:NavItem[]=[
{label:"Students",href:"/students",icon:Users,description:"Student profiles",group:"Students"},
{label:"Enrollments",href:"/enrollments",icon:ClipboardList,description:"Class and session enrollments",group:"Students"},
{label:"Classes & Sections",href:"/classes",icon:GraduationCap,description:"Academic groups",group:"Academics"},
{label:"Academic Sessions",href:"/sessions",icon:CalendarDays,description:"Academic years",group:"Academics"},
{label:"Fee Heads",href:"/fee-heads",icon:Tags,description:"Fee categories",group:"Fee setup"},
{label:"Fee Structure",href:"/fee-structure",icon:Layers3,description:"Class-wise fee plans",group:"Fee setup"},
{label:"Demand Bills",href:"/demand-bills",icon:FileText,description:"Fee demands",group:"Billing"},
{label:"Payments",href:"/payments",icon:CreditCard,description:"Payment transactions",group:"Billing"},
{label:"Receipts",href:"/receipts",icon:ReceiptText,description:"Payment receipts",group:"Billing"},
{label:"Collection Report",href:"/reports/collections",icon:ChartNoAxesCombined,description:"Collection summaries",group:"Reports"},
{label:"Due Report",href:"/reports/dues",icon:Wallet,description:"Outstanding balances",group:"Reports"},
{label:"Users & Roles",href:"/users",icon:Users,description:"Staff access",group:"Administration"},
{label:"Settings",href:"/settings",icon:Settings2,description:"School configuration",group:"Administration"}];
export const secondaryNavigation:NavItem[]=[
{label:"Dashboard",href:"/dashboard",icon:LayoutDashboard,description:"Fee overview"},
{label:"Collect Fee",href:"/collect",icon:Wallet,description:"Record a payment"},
{label:"Dues",href:"/dues",icon:Bell,description:"Outstanding fee balances"}];
