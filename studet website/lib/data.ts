export type Subject = {
  id: string
  name: string
  code: string
  semester: number
}

export type Note = {
  id: string
  title: string
  subject: string
  semester: number
  unit: string
  pages: number
  sizeMb: number
  updated: string
}

export type Pyq = {
  id: string
  subject: string
  year: number
  exam: string
  semester: number
  sizeMb: number
}

export type SyllabusDoc = {
  id: string
  title: string
  semester: number
  subjects: number
  updated: string
}

export type Announcement = {
  id: string
  title: string
  body: string
  date: string
  category: 'Exam' | 'Assignment' | 'Notice' | 'Event'
  pinned?: boolean
}

export type Resource = {
  id: string
  title: string
  description: string
  url: string
  category: 'Reference' | 'Video' | 'Tool' | 'Practice'
}

export const subjects: Subject[] = [
  { id: 's1', name: 'Design and Analysis of Algorithm', code: 'CS301', semester: 5 },
  { id: 's2', name: 'Digital Image Processing', code: 'CS312', semester: 5 },
  { id: 's3', name: 'Cloud Computing', code: 'CS334', semester: 5 },
  { id: 's4', name: 'Full Stack Development-Backend', code: 'CS336', semester: 5 },
  { id: 's5', name: 'Introduction to Artificial Intelligence', code: 'CS339', semester: 5 },
  { id: 's6', name: 'Design and Analysis of Algorithm', code: 'CS301', semester: 5 },
  { id: 's7', name: 'Introduction to Internet Of Things', code: 'CS341', semester: 5 },
  { id: 's8', name: 'Data Compression', code: 'CS342', semester: 5 },
  { id: 's9', name: 'Engineering Computation using SciLab', code: 'CS387', semester: 5 },
  { id: 's10', name: 'Internship/Industrial Training/Apprenticeship-1', code: 'CS398', semester: 5 },
  { id: 's11', name: 'Mobile App Development Lab', code: 'CS338', semester: 5 },
]

export const notes: Note[] = [
  { id: 'n1', title: 'Trees, BSTs & Balancing', subject: 'Data Structures', semester: 3, unit: 'Unit 3', pages: 42, sizeMb: 3.1, updated: '2026-05-28' },
  { id: 'n2', title: 'Graphs & Shortest Paths', subject: 'Data Structures', semester: 3, unit: 'Unit 4', pages: 38, sizeMb: 2.7, updated: '2026-05-30' },
  { id: 'n3', title: 'Process Scheduling', subject: 'Operating Systems', semester: 5, unit: 'Unit 2', pages: 31, sizeMb: 2.2, updated: '2026-06-02' },
  { id: 'n4', title: 'Deadlocks & Synchronization', subject: 'Operating Systems', semester: 5, unit: 'Unit 3', pages: 29, sizeMb: 2.0, updated: '2026-06-09' },
  { id: 'n5', title: 'Normalization & ER Models', subject: 'Database Management', semester: 5, unit: 'Unit 2', pages: 47, sizeMb: 3.6, updated: '2026-06-11' },
  { id: 'n6', title: 'Transactions & Concurrency', subject: 'Database Management', semester: 5, unit: 'Unit 4', pages: 35, sizeMb: 2.9, updated: '2026-06-14' },
  { id: 'n7', title: 'TCP/IP & Routing', subject: 'Computer Networks', semester: 6, unit: 'Unit 3', pages: 52, sizeMb: 4.1, updated: '2026-05-19' },
  { id: 'n8', title: 'Relations & Lattices', subject: 'Discrete Mathematics', semester: 3, unit: 'Unit 2', pages: 26, sizeMb: 1.8, updated: '2026-04-22' },
  { id: 'n9', title: 'Finite Automata & Regular Languages', subject: 'Theory of Computation', semester: 5, unit: 'Unit 1', pages: 40, sizeMb: 3.0, updated: '2026-06-06' },
  { id: 'n10', title: 'Agile & SDLC Models', subject: 'Software Engineering', semester: 6, unit: 'Unit 1', pages: 33, sizeMb: 2.4, updated: '2026-06-12' },
  { id: 'n11', title: 'Supervised Learning Foundations', subject: 'Machine Learning', semester: 7, unit: 'Unit 2', pages: 58, sizeMb: 4.8, updated: '2026-06-15' },
  { id: 'n12', title: 'Sorting & Complexity Analysis', subject: 'Data Structures', semester: 3, unit: 'Unit 2', pages: 30, sizeMb: 2.1, updated: '2026-05-10' },
]

export const pyqs: Pyq[] = [
  { id: 'p1', subject: 'Design and Analysis of Algorithm', year: 2026-27, exam: 'End Semester', semester: 5, sizeMb: 1.2 },
  { id: 'p2', subject: 'Digital Image Processing', year: 2026-27, exam: 'End Semester', semester: 5, sizeMb: 1.1 },
  { id: 'p3', subject: 'Operating Systems', year: 2025, exam: 'End Semester', semester: 5, sizeMb: 1.4 },
  { id: 'p4', subject: 'Operating Systems', year: 2024, exam: 'Mid Semester', semester: 5, sizeMb: 0.9 },
  { id: 'p5', subject: 'Database Management', year: 2025, exam: 'End Semester', semester: 5, sizeMb: 1.3 },
  { id: 'p6', subject: 'Database Management', year: 2023, exam: 'End Semester', semester: 5, sizeMb: 1.2 },
  { id: 'p7', subject: 'Computer Networks', year: 2025, exam: 'End Semester', semester: 6, sizeMb: 1.5 },
  { id: 'p8', subject: 'Theory of Computation', year: 2024, exam: 'End Semester', semester: 5, sizeMb: 1.0 },
  { id: 'p9', subject: 'Software Engineering', year: 2025, exam: 'Mid Semester', semester: 6, sizeMb: 0.8 },
  { id: 'p10', subject: 'Machine Learning', year: 2025, exam: 'End Semester', semester: 7, sizeMb: 1.6 },
  { id: 'p11', subject: 'Discrete Mathematics', year: 2024, exam: 'End Semester', semester: 3, sizeMb: 1.1 },
  { id: 'p12', subject: 'Machine Learning', year: 2023, exam: 'End Semester', semester: 7, sizeMb: 1.5 },
]

export const stats = {
  notes: notes.length * 11,
  pyqs: pyqs.length * 8,
  subjects: subjects.length,
}
