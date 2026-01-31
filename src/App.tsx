import { useState } from "react";
import { Box, Button, Stack } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { StudentsTable } from "@components/StudentsTable";
import { StudentEditModal } from "@components/StudentEditModal";
import type { NewStudent, Student } from "@src/types/Student";
import { students as initialStudents } from "@utils/students";

function App() {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [isStudentEditModalOpen, setIsStudentEditModalOpen] = useState(false);
  const handleStudentEditModalOpen = () => {
    setIsStudentEditModalOpen(true);
  };
  const handleStudentEditModalSave = (student: NewStudent) => {
    const id = crypto.randomUUID();
    const newStudent: Student = { id, ...student };
    setStudents((prev) => [newStudent, ...prev]);
    setIsStudentEditModalOpen(false);
  };

  const handleStudentEditModalClose = () => {
    setIsStudentEditModalOpen(false);
  };
  return (
    <>
      <h1>Students table</h1>
      <Box sx={{ display: "flex", flexDirection: "column", gap: "5px" }}>
        <Stack direction={"row"} justifyContent={"flex-end"}>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleStudentEditModalOpen}
          >
            Add Student
          </Button>
        </Stack>
        <StudentsTable students={students} />
      </Box>
      <StudentEditModal
        open={isStudentEditModalOpen}
        onSave={handleStudentEditModalSave}
        onClose={handleStudentEditModalClose}
        maxWidth="xs"
        fullWidth
      />
    </>
  );
}

export default App;
