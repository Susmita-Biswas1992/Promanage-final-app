import * as Yup from "yup";

export const createProjectSchema = Yup.object({
  title: Yup.string().required("Title is required"),
  description: Yup.string().required("Description is required"),
  assignedTo: Yup.string().required("Assigned to is required"),
  deadline: Yup.string().required("Deadline is required"),
  status: Yup.string().required("Status is required"),
});