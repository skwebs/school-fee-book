import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, GraduationCap, Phone, UserRound, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PageHeading } from "@/components/layout/page-heading";
import { Button } from "@/components/ui/button";
import { sampleStudents } from "@/lib/students";
import type { StudentStatus } from "@/lib/students";

function StatusBadge({ status }: { status: StudentStatus }) {
  const styles: Record<StudentStatus, string> = {
    Active: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    Pending: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
    Inactive: "bg-muted text-muted-foreground",
  };

  return <span className={"inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold " + styles[status]}>{status}</span>;
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-1 break-words text-sm font-medium">{value || "Not provided"}</p>
    </div>
  );
}

function DetailCard({ title, icon: Icon, children }: { title: string; icon: LucideIcon; children: React.ReactNode }) {
  return (
    <section className="surface-card rounded-2xl p-4 sm:p-5">
      <div className="mb-4 flex items-center gap-2">
        <span className="grid size-8 place-items-center rounded-lg bg-accent"><Icon className="size-4" /></span>
        <h2 className="text-sm font-semibold">{title}</h2>
      </div>
      {children}
    </section>
  );
}

export default async function StudentProfilePage({
  params,
}: {
  params: Promise<{ studentId: string }>;
}) {
  const { studentId } = await params;
  const student = sampleStudents.find((record) => record.id === studentId);

  if (!student) notFound();

  const enrollment = student.currentEnrollment;

  return (
    <>
      <PageHeading
        eyebrow="Student profile"
        title={student.fullName}
        description={"Admission number " + student.admissionNumber}
        action={
          <Button asChild variant="outline" size="sm">
            <Link href="/students"><ArrowLeft className="size-4" /> Back to students</Link>
          </Button>
        }
      />

      <div className="mb-5 flex items-center gap-3 rounded-2xl border border-border bg-card p-4 sm:p-5">
        <div className="grid size-12 shrink-0 place-items-center rounded-full bg-accent text-sm font-semibold">
          {student.fullName.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{student.fullName}</p>
          <p className="mt-1 text-xs text-muted-foreground">{student.admissionNumber}</p>
        </div>
        <StatusBadge status={student.status} />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <DetailCard title="Student information" icon={UserRound}>
          <div className="grid grid-cols-2 gap-x-4 gap-y-5">
            <DetailItem label="Date of birth" value={student.dateOfBirth} />
            <DetailItem label="Gender" value={student.gender} />
            <DetailItem label="Admission date" value={student.admissionDate} />
            <DetailItem label="Admission number" value={student.admissionNumber} />
          </div>
        </DetailCard>

        <DetailCard title="Parent and guardian" icon={Users}>
          <div className="grid grid-cols-2 gap-x-4 gap-y-5">
            <DetailItem label="Father's name" value={student.fatherName} />
            <DetailItem label="Mother's name" value={student.motherName} />
            <DetailItem label="Primary guardian" value={student.guardianName} />
            <div className="min-w-0">
              <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">Guardian phone</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm font-medium"><Phone className="size-3.5 text-muted-foreground" />{student.guardianPhone}</p>
            </div>
          </div>
        </DetailCard>

        <DetailCard title="Current enrollment" icon={GraduationCap}>
          {enrollment ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-5">
              <DetailItem label="Academic session" value={enrollment.session} />
              <DetailItem label="Class and section" value={enrollment.className + " · " + enrollment.section} />
              <DetailItem label="Roll number" value={enrollment.rollNumber} />
              <DetailItem label="Enrollment status" value={enrollment.status} />
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">There is no current enrollment for this student.</p>
          )}
        </DetailCard>

        <DetailCard title="Enrollment history" icon={CalendarDays}>
          {student.enrollmentHistory.length > 0 ? (
            <div className="divide-y divide-border/70">
              {student.enrollmentHistory.map((item) => (
                <div key={item.session + item.className} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{item.className} · Section {item.section}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{item.session} · Roll {item.rollNumber}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-[10px] font-medium text-muted-foreground">{item.status}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No enrollment history is available.</p>
          )}
        </DetailCard>
      </div>

      <p className="mt-5 rounded-xl border border-sky-500/20 bg-sky-500/5 px-3 py-2.5 text-[11px] leading-5 text-muted-foreground">
        Demonstration profile. The records shown here are fictional sample data and are not stored in a database.
      </p>
    </>
  );
}
