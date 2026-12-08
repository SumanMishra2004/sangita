export interface CourseEntry {
  semester: string;
  courses: string[];
}

export const uemCourses: CourseEntry[] = [
  {
    semester: "2024 Odd Semester",
    courses: ["Essential Studies for Professionals"],
  },
  {
    semester: "2025 Even Semester",
    courses: [
      "Cloud Computing and Internet of Things Lab",
      "Design and Analysis of Algorithm Lab",
      "Essential Studies for Professionals",
      "Advanced Programming",
    ],
  },
  {
    semester: "2025 Odd Semester",
    courses: [
      "Database Management Lab",
      "Design and Analysis of Algorithm Lab",
      "Compiler Design",
      "Theory of Computation",
    ],
  },
];

export interface TAEntry {
  period: string;
  courses: string[];
}

export const iiestTACourses: TAEntry[] = [
  {
    period: "2018–2024 (Odd Semesters)",
    courses: ["Introduction to Computing Lab"],
  },
  {
    period: "2022 Even Semester",
    courses: ["Prolog and AI Lab", "Machine Learning Lab"],
  },
  {
    period: "2023",
    courses: ["Database Management Systems Lab", "Software Engineering Lab"],
  },
  {
    period: "2021–22",
    courses: ["Data Structures Lab", "Natural Language Processing", "Machine Learning"],
  },
  {
    period: "2019",
    courses: ["Computer Architecture Lab"],
  },
];
