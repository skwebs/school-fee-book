"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Download,
  FileDown,
  Plus,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { sampleStudents, type StudentRecord, type StudentStatus } from "@/lib/students";

type FilterState = {
  session: string;
  className: string;
  section: string;
  status: string;
  gender: string;
};

type SortKey = "fullName" | "admissionNumber" | "className" | "session" | "status";
type SortState = { key: SortKey; direction: "asc" | "desc" };

const EMPTY_FILTERS: FilterState = {
  session: "all",
  className: "all",
  section: "all",
  status: "all",
  gender: "all",
};

const PAGE_SIZE = 5;

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function getClassLabel(student: StudentRecord) {
  const enrollment = student.currentEnrollment;
  return enrollment ? enrollment.className + " · " + enrollment.section : "No current class";
}

function getSessionLabel(student: StudentRecord) {
  return student.currentEnrollment?.session ?? student.enrollmentHistory[0]?.session ?? "—";
}

function getSortValue(student: StudentRecord, key: SortKey) {
  switch (key) {
    case "fullName":
      return student.fullName;
    case "admissionNumber":
      return student.admissionNumber;
    case "className":
      return getClassLabel(student);
    case "session":
      return getSessionLabel(student);
    case "status":
      return student.status;
  }
}

function StatusBadge({ status }: { status: StudentStatus }) {
  const styles: Record<StudentStatus, string> = {
    Active: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    Pending: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
    Inactive: "bg-muted text-muted-foreground",
  };

  return (
    <span className={cn("inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-[10px] font-semibold", styles[status])}>
      {status}
    </span>
  );
}

function SortButton({
  label,
  sortKey,
  sort,
  onSort,
}: {
  label: string;
  sortKey: SortKey;
  sort: SortState;
  onSort: (key: SortKey) => void;
}) {
  const active = sort.key === sortKey;

  return (
    <button
      type="button"
      onClick={() => onSort(sortKey)}
      className="inline-flex items-center gap-1.5 text-left transition-colors hover:text-foreground"
      aria-label={"Sort by " + label}
      aria-pressed={active}
    >
      {label}
      <ArrowUpDown className={cn("size-3.5", active ? "text-primary" : "text-muted-foreground/60")} />
      {active ? <span className="sr-only">{sort.direction === "asc" ? "ascending" : "descending"}</span> : null}
    </button>
  );
}

function csvCell(value: string) {
  const safeValue = /^[\s]*[=+\-@]/.test(value) ? "'" + value : value;
  return '"' + safeValue.replace(/"/g, '""') + '"';
}

export function StudentDirectory() {
  const [query, setQuery] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>(EMPTY_FILTERS);
  const [sort, setSort] = useState<SortState>({ key: "fullName", direction: "asc" });
  const [page, setPage] = useState(1);
  const [notice, setNotice] = useState("");

  const filterOptions = useMemo(() => ({
    sessions: Array.from(new Set(sampleStudents.flatMap((student) => student.enrollmentHistory.map((item) => item.session)))).sort(),
    classes: Array.from(new Set(sampleStudents.flatMap((student) => student.enrollmentHistory.map((item) => item.className)))).sort(),
    sections: Array.from(new Set(sampleStudents.flatMap((student) => student.enrollmentHistory.map((item) => item.section)))).sort(),
  }), []);

  const filteredStudents = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();

    return sampleStudents
      .filter((student) => {
        const enrollmentText = student.enrollmentHistory
          .map((item) => [item.session, item.className, item.section, item.rollNumber].join(" "))
          .join(" ");
        const searchableText = [
          student.fullName,
          student.admissionNumber,
          student.fatherName,
          student.motherName,
          student.guardianName,
          student.guardianPhone,
          student.gender,
          student.status,
          enrollmentText,
        ].join(" ").toLocaleLowerCase();

        const matchesQuery = !normalizedQuery || searchableText.includes(normalizedQuery);
        const hasEnrollmentFilters = filters.session !== "all" || filters.className !== "all" || filters.section !== "all";
        const matchesEnrollment = !hasEnrollmentFilters || student.enrollmentHistory.some((item) => (
          (filters.session === "all" || item.session === filters.session) &&
          (filters.className === "all" || item.className === filters.className) &&
          (filters.section === "all" || item.section === filters.section)
        ));
        const matchesStatus = filters.status === "all" || student.status === filters.status;
        const matchesGender = filters.gender === "all" || student.gender === filters.gender;

        return matchesQuery && matchesEnrollment && matchesStatus && matchesGender;
      })
      .sort((left, right) => {
        const comparison = getSortValue(left, sort.key).localeCompare(getSortValue(right, sort.key), undefined, {
          numeric: true,
          sensitivity: "base",
        });
        return sort.direction === "asc" ? comparison : -comparison;
      });
  }, [filters, query, sort]);

  const pageCount = Math.max(1, Math.ceil(filteredStudents.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const visibleStudents = filteredStudents.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const activeFilterCount = Object.values(filters).filter((value) => value !== "all").length;

  function updateFilter<Key extends keyof FilterState>(key: Key, value: FilterState[Key]) {
    setFilters((current) => ({ ...current, [key]: value }));
    setPage(1);
  }

  function changeSort(key: SortKey) {
    setSort((current) => ({
      key,
      direction: current.key === key && current.direction === "asc" ? "desc" : "asc",
    }));
  }

  function clearFilters() {
    setFilters(EMPTY_FILTERS);
    setQuery("");
    setPage(1);
  }

  function exportStudents() {
    if (filteredStudents.length === 0) return;

    const rows = [
      ["Student name", "Admission number", "Father name", "Mother name", "Class", "Section", "Roll number", "Academic session", "Gender", "Status"],
      ...filteredStudents.map((student) => [
        student.fullName,
        student.admissionNumber,
        student.fatherName,
        student.motherName,
        student.currentEnrollment?.className ?? "",
        student.currentEnrollment?.section ?? "",
        student.currentEnrollment?.rollNumber ?? "",
        getSessionLabel(student),
        student.gender,
        student.status,
      ]),
    ];

    const csv = "\uFEFF" + rows.map((row) => row.map(csvCell).join(",")).join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const objectUrl = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = objectUrl;
    anchor.download = "students-" + new Date().toISOString().slice(0, 10) + ".csv";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  }

  return (
    <div className="min-w-0">
      <header className="sticky top-[60px] z-20 -mx-4 mb-4 border-b border-border bg-background/95 px-4 pb-3 pt-2 shadow-sm backdrop-blur-xl sm:-mx-6 sm:px-6 md:top-[68px] md:-mx-8 md:px-8">
        <div className="flex min-w-0 items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">Students</h1>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {sampleStudents.length} sample records
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="size-9 sm:hidden"
              onClick={exportStudents}
              disabled={filteredStudents.length === 0}
              aria-label="Export filtered students as CSV"
              title="Export CSV"
            >
              <Download className="size-4" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="hidden sm:inline-flex"
              onClick={exportStudents}
              disabled={filteredStudents.length === 0}
            >
              <FileDown className="size-4" />
              Export
            </Button>
            <Button
              type="button"
              size="sm"
              className="h-9 px-3"
              onClick={() => setNotice("Student registration is not connected to a database yet. No record has been created.")}
            >
              <Plus className="size-4" />
              <span className="sm:hidden">Add</span>
              <span className="hidden sm:inline">Add student</span>
            </Button>
          </div>
        </div>

        <div className="mt-3 flex min-w-0 items-center gap-2">
          <label className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-xl border border-border bg-card px-3 focus-within:border-primary">
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
              placeholder="Search name, admission no., parent..."
              aria-label="Search students"
              autoComplete="off"
              className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-muted-foreground"
            />
            {query ? (
              <button type="button" onClick={() => { setQuery(""); setPage(1); }} aria-label="Clear search" className="rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-foreground">
                <X className="size-3.5" />
              </button>
            ) : null}
          </label>
          <Button
            type="button"
            variant={filtersOpen || activeFilterCount > 0 ? "secondary" : "outline"}
            size="sm"
            className="h-10 shrink-0 px-3"
            onClick={() => setFiltersOpen((open) => !open)}
            aria-expanded={filtersOpen}
            aria-controls="student-filters"
          >
            <SlidersHorizontal className="size-4" />
            <span className="hidden sm:inline">Filters</span>
            {activeFilterCount > 0 ? <span className="grid size-5 place-items-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">{activeFilterCount}</span> : null}
          </Button>
        </div>

        {filtersOpen ? (
          <div id="student-filters" className="mt-3 grid grid-cols-2 gap-2 rounded-xl border border-border bg-card p-3 sm:grid-cols-3 lg:grid-cols-5">
            <label className="min-w-0">
              <span className="mb-1.5 block text-[10px] font-medium text-muted-foreground">Academic session</span>
              <select value={filters.session} onChange={(event) => updateFilter("session", event.target.value)} className="h-9 w-full min-w-0 rounded-lg border border-border bg-background px-2 text-xs">
                <option value="all">All sessions</option>
                {filterOptions.sessions.map((value) => <option key={value} value={value}>{value}</option>)}
              </select>
            </label>
            <label className="min-w-0">
              <span className="mb-1.5 block text-[10px] font-medium text-muted-foreground">Class</span>
              <select value={filters.className} onChange={(event) => updateFilter("className", event.target.value)} className="h-9 w-full min-w-0 rounded-lg border border-border bg-background px-2 text-xs">
                <option value="all">All classes</option>
                {filterOptions.classes.map((value) => <option key={value} value={value}>{value}</option>)}
              </select>
            </label>
            <label className="min-w-0">
              <span className="mb-1.5 block text-[10px] font-medium text-muted-foreground">Section</span>
              <select value={filters.section} onChange={(event) => updateFilter("section", event.target.value)} className="h-9 w-full min-w-0 rounded-lg border border-border bg-background px-2 text-xs">
                <option value="all">All sections</option>
                {filterOptions.sections.map((value) => <option key={value} value={value}>{value}</option>)}
              </select>
            </label>
            <label className="min-w-0">
              <span className="mb-1.5 block text-[10px] font-medium text-muted-foreground">Status</span>
              <select value={filters.status} onChange={(event) => updateFilter("status", event.target.value)} className="h-9 w-full min-w-0 rounded-lg border border-border bg-background px-2 text-xs">
                <option value="all">All statuses</option>
                <option value="Active">Active</option>
                <option value="Pending">Pending</option>
                <option value="Inactive">Inactive</option>
              </select>
            </label>
            <label className="min-w-0">
              <span className="mb-1.5 block text-[10px] font-medium text-muted-foreground">Gender</span>
              <select value={filters.gender} onChange={(event) => updateFilter("gender", event.target.value)} className="h-9 w-full min-w-0 rounded-lg border border-border bg-background px-2 text-xs">
                <option value="all">All genders</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </label>
            <div className="col-span-2 flex items-center justify-between gap-2 sm:col-span-3 lg:col-span-5">
              <span className="text-[10px] text-muted-foreground">{activeFilterCount} active filters</span>
              <button type="button" onClick={clearFilters} className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline">
                <X className="size-3.5" />
                Clear all filters
              </button>
            </div>
          </div>
        ) : null}
      </header>

      {notice ? (
        <div role="status" className="mb-3 flex items-start justify-between gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 px-3 py-2.5 text-xs text-muted-foreground">
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice("")} aria-label="Dismiss message" className="shrink-0 rounded p-0.5 hover:bg-accent">
            <X className="size-3.5" />
          </button>
        </div>
      ) : null}

      <section className="surface-card overflow-hidden rounded-2xl">
        <div className="flex items-center justify-between border-b border-border/70 px-4 py-3 sm:px-5">
          <div>
            <h2 className="text-sm font-semibold">Student register</h2>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              Showing {visibleStudents.length} of {filteredStudents.length} matching records
            </p>
          </div>
          <span className="text-[10px] text-muted-foreground">{filteredStudents.length} results</span>
        </div>

        {visibleStudents.length > 0 ? (
          <>
            <div className="divide-y divide-border/70 md:hidden">
              {visibleStudents.map((student) => (
                <Link
                  key={student.id}
                  href={"/students/" + student.id}
                  className="flex min-w-0 items-center gap-3 px-4 py-3.5 transition-colors hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-xs font-semibold text-foreground">
                    {getInitials(student.fullName)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-foreground">{student.fullName}</span>
                    <span className="mt-1 block truncate text-[10px] text-muted-foreground">
                      {student.admissionNumber} · {getClassLabel(student)}
                    </span>
                  </span>
                  <StatusBadge status={student.status} />
                  <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
                </Link>
              ))}
            </div>

            <div className="hidden overflow-hidden md:block">
              <table className="w-full table-fixed text-left text-xs">
                <thead className="bg-muted/40 text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                  <tr>
                    <th scope="col" aria-sort={sort.key === "fullName" ? (sort.direction === "asc" ? "ascending" : "descending") : "none"} className="w-[26%] px-5 py-3 font-semibold">
                      <SortButton label="Student" sortKey="fullName" sort={sort} onSort={changeSort} />
                    </th>
                    <th scope="col" aria-sort={sort.key === "admissionNumber" ? (sort.direction === "asc" ? "ascending" : "descending") : "none"} className="w-[18%] px-4 py-3 font-semibold">
                      <SortButton label="Admission no." sortKey="admissionNumber" sort={sort} onSort={changeSort} />
                    </th>
                    <th scope="col" aria-sort={sort.key === "className" ? (sort.direction === "asc" ? "ascending" : "descending") : "none"} className="w-[20%] px-4 py-3 font-semibold">
                      <SortButton label="Class / section" sortKey="className" sort={sort} onSort={changeSort} />
                    </th>
                    <th scope="col" aria-sort={sort.key === "session" ? (sort.direction === "asc" ? "ascending" : "descending") : "none"} className="w-[14%] px-4 py-3 font-semibold">
                      <SortButton label="Session" sortKey="session" sort={sort} onSort={changeSort} />
                    </th>
                    <th scope="col" aria-sort={sort.key === "status" ? (sort.direction === "asc" ? "ascending" : "descending") : "none"} className="w-[12%] px-4 py-3 font-semibold">
                      <SortButton label="Status" sortKey="status" sort={sort} onSort={changeSort} />
                    </th>
                    <th scope="col" className="w-[10%] px-4 py-3 text-right font-semibold">Profile</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  {visibleStudents.map((student) => (
                    <tr key={student.id} className="transition-colors hover:bg-muted/25">
                      <td className="px-5 py-3.5">
                        <Link href={"/students/" + student.id} className="block truncate font-semibold text-foreground hover:text-primary">
                          {student.fullName}
                        </Link>
                      </td>
                      <td className="truncate px-4 py-3.5 text-muted-foreground">{student.admissionNumber}</td>
                      <td className="truncate px-4 py-3.5 text-muted-foreground">{getClassLabel(student)}</td>
                      <td className="truncate px-4 py-3.5 text-muted-foreground">{getSessionLabel(student)}</td>
                      <td className="px-4 py-3.5"><StatusBadge status={student.status} /></td>
                      <td className="px-4 py-3.5 text-right">
                        <Link href={"/students/" + student.id} className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-primary hover:bg-accent">
                          View <ChevronRight className="size-3.5" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <div className="px-5 py-14 text-center">
            <div className="mx-auto grid size-10 place-items-center rounded-full bg-muted text-muted-foreground">
              <Search className="size-4" />
            </div>
            <h3 className="mt-3 text-sm font-semibold">No students found</h3>
            <p className="mt-1 text-xs text-muted-foreground">Try changing your search or filter criteria.</p>
            <Button type="button" variant="outline" size="sm" className="mt-4" onClick={clearFilters}>Clear search and filters</Button>
          </div>
        )}

        <div className="flex flex-col gap-2 border-t border-border/70 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <p className="text-[10px] text-muted-foreground">Demo data · Student records are not stored in a database.</p>
          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <span className="text-[10px] text-muted-foreground">Page {currentPage} of {pageCount}</span>
            <div className="flex items-center gap-1">
              <Button type="button" variant="outline" size="icon" className="size-8" onClick={() => setPage((value) => Math.max(1, value - 1))} disabled={currentPage <= 1} aria-label="Previous page">
                <ChevronLeft className="size-4" />
              </Button>
              <Button type="button" variant="outline" size="icon" className="size-8" onClick={() => setPage((value) => Math.min(pageCount, value + 1))} disabled={currentPage >= pageCount} aria-label="Next page">
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
