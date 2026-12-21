export type StudentStatus = "Active" | "Pending" | "Inactive";
export type EnrollmentStatus = "Current" | "Completed" | "Withdrawn";

export type StudentEnrollment = {
  session: string;
  className: string;
  section: string;
  rollNumber: string;
  status: EnrollmentStatus;
};

export type StudentRecord = {
  id: string;
  fullName: string;
  admissionNumber: string;
  fatherName: string;
  motherName: string;
  guardianName: string;
  guardianPhone: string;
  gender: "Male" | "Female";
  dateOfBirth: string;
  admissionDate: string;
  status: StudentStatus;
  currentEnrollment: StudentEnrollment | null;
  enrollmentHistory: StudentEnrollment[];
};

/**
 * Fictional records used only by the UI prototype.
 * Replace this module with tenant-scoped database queries when persistence
 * and authentication are introduced.
 */
export const sampleStudents: StudentRecord[] = [
  {
    id: "1",
    fullName: "Aarav Kumar",
    admissionNumber: "ADM-001",
    fatherName: "Rajesh Kumar",
    motherName: "Sunita Kumar",
    guardianName: "Rajesh Kumar",
    guardianPhone: "Not provided",
    gender: "Male",
    dateOfBirth: "14 Feb 2014",
    admissionDate: "05 Apr 2020",
    status: "Active",
    currentEnrollment: {
      session: "2026–27",
      className: "Class 6",
      section: "A",
      rollNumber: "06",
      status: "Current",
    },
    enrollmentHistory: [
      { session: "2026–27", className: "Class 6", section: "A", rollNumber: "06", status: "Current" },
      { session: "2025–26", className: "Class 5", section: "A", rollNumber: "12", status: "Completed" },
    ],
  },
  {
    id: "2",
    fullName: "Meera Singh",
    admissionNumber: "ADM-002",
    fatherName: "Amit Singh",
    motherName: "Anita Singh",
    guardianName: "Anita Singh",
    guardianPhone: "Not provided",
    gender: "Female",
    dateOfBirth: "22 Sep 2016",
    admissionDate: "03 Apr 2022",
    status: "Active",
    currentEnrollment: {
      session: "2026–27",
      className: "Class 4",
      section: "B",
      rollNumber: "18",
      status: "Current",
    },
    enrollmentHistory: [
      { session: "2026–27", className: "Class 4", section: "B", rollNumber: "18", status: "Current" },
      { session: "2025–26", className: "Class 3", section: "B", rollNumber: "21", status: "Completed" },
    ],
  },
  {
    id: "3",
    fullName: "Rohan Das",
    admissionNumber: "ADM-003",
    fatherName: "Sanjay Das",
    motherName: "Pooja Das",
    guardianName: "Sanjay Das",
    guardianPhone: "Not provided",
    gender: "Male",
    dateOfBirth: "09 Jan 2012",
    admissionDate: "08 Apr 2019",
    status: "Active",
    currentEnrollment: {
      session: "2026–27",
      className: "Class 8",
      section: "A",
      rollNumber: "09",
      status: "Current",
    },
    enrollmentHistory: [
      { session: "2026–27", className: "Class 8", section: "A", rollNumber: "09", status: "Current" },
      { session: "2025–26", className: "Class 7", section: "A", rollNumber: "14", status: "Completed" },
    ],
  },
  {
    id: "4",
    fullName: "Anaya Verma",
    admissionNumber: "ADM-004",
    fatherName: "Vivek Verma",
    motherName: "Neha Verma",
    guardianName: "Vivek Verma",
    guardianPhone: "Not provided",
    gender: "Female",
    dateOfBirth: "17 Jun 2018",
    admissionDate: "04 Apr 2023",
    status: "Active",
    currentEnrollment: {
      session: "2026–27",
      className: "Class 2",
      section: "B",
      rollNumber: "11",
      status: "Current",
    },
    enrollmentHistory: [
      { session: "2026–27", className: "Class 2", section: "B", rollNumber: "11", status: "Current" },
      { session: "2025–26", className: "Class 1", section: "B", rollNumber: "25", status: "Completed" },
    ],
  },
  {
    id: "5",
    fullName: "Kabir Ali",
    admissionNumber: "ADM-005",
    fatherName: "Imran Ali",
    motherName: "Farah Ali",
    guardianName: "Imran Ali",
    guardianPhone: "Not provided",
    gender: "Male",
    dateOfBirth: "30 Nov 2015",
    admissionDate: "12 Apr 2026",
    status: "Pending",
    currentEnrollment: {
      session: "2026–27",
      className: "Class 5",
      section: "C",
      rollNumber: "—",
      status: "Current",
    },
    enrollmentHistory: [
      { session: "2026–27", className: "Class 5", section: "C", rollNumber: "—", status: "Current" },
    ],
  },
  {
    id: "6",
    fullName: "Priya Kumari",
    admissionNumber: "ADM-006",
    fatherName: "Mahesh Kumar",
    motherName: "Rekha Kumari",
    guardianName: "Mahesh Kumar",
    guardianPhone: "Not provided",
    gender: "Female",
    dateOfBirth: "05 Mar 2013",
    admissionDate: "06 Apr 2021",
    status: "Inactive",
    currentEnrollment: null,
    enrollmentHistory: [
      { session: "2025–26", className: "Class 3", section: "A", rollNumber: "08", status: "Withdrawn" },
      { session: "2024–25", className: "Class 2", section: "A", rollNumber: "16", status: "Completed" },
    ],
  },
];
