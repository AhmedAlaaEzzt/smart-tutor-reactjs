import Button from "@mui/material/Button";
import Dialog, { type DialogProps } from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";

import { StudentForm } from "./StudentForm";
import type { NewStudent, Student } from "@/types/Student";
import { useState, type ChangeEvent } from "react";

const initialFormData: Omit<Student, "id"> = {
  name: "",
  age: "",
  email: "",
  class: "",
};

type StudentEditModalProps = DialogProps & {
  onSave: (student: NewStudent) => void;
  onClose: () => void;
};

export const StudentEditModal = ({
  onSave,
  onClose,
  ...studentEditModalProps
}: StudentEditModalProps) => {
  const [formData, setFormData] = useState<NewStudent>(initialFormData);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCancel = () => {
    onClose();
    setFormData(initialFormData);
  };

  const handleSave = () => {
    onSave(formData);
    setFormData(initialFormData);
  };

  return (
    <Dialog {...studentEditModalProps} onClose={handleCancel}>
      <DialogTitle>Add new student</DialogTitle>
      <DialogContent>
        <StudentForm formData={formData} onChange={handleChange} />
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button onClick={handleCancel} variant="outlined">
          Cancel
        </Button>
        <Button onClick={handleSave} variant="contained">
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};
