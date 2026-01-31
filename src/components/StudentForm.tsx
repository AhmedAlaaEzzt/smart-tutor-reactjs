import type { NewStudent } from "@src/types/Student";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import type { ChangeEvent } from "react";

interface StudentFormProps {
  formData: NewStudent;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

export const StudentForm = ({ formData, onChange }: StudentFormProps) => {
  const { name, age, email, class: studentClass } = formData;
  return (
    <Stack direction="column" spacing={2} sx={{ pt: 2 }}>
      <TextField
        id="txt-full-name"
        label="Full Name"
        variant="outlined"
        name="name"
        value={name}
        onChange={onChange}
      />
      <TextField
        id="txt-age"
        label="Age"
        variant="outlined"
        name="age"
        value={age}
        onChange={onChange}
      />
      <TextField
        id="txt-email"
        label="Email"
        variant="outlined"
        type="email"
        name="email"
        value={email}
        onChange={onChange}
      />
      <TextField
        id="txt-class"
        label="Class"
        variant="outlined"
        name="class"
        value={studentClass}
        onChange={onChange}
      />
    </Stack>
  );
};
