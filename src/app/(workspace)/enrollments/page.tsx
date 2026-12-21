import { ManagementPage } from "@/components/shared/management-page";
import { pageConfigs } from "@/lib/sample-data";
export default function Page() { return <ManagementPage config={pageConfigs["enrollments"]} />; }
