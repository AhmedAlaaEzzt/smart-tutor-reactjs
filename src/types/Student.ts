export interface Student {
  id: string;
  name: string;
  age: string;
  email: string;
  class: string;
}

export type NewStudent = Omit<Student, "id">;
