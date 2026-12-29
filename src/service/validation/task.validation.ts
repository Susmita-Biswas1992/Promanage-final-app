import * as yup from "yup";
export const taskSchema = yup.object({
  title: yup.string().required("Title is required"),
  description: yup.string().required("Description is required"),
  status: yup.string().required("Status is required"),
  priority: yup.string().required("Priority is required"),
  deadline: yup.string().required("Deadline is required"),
  projectId: yup.string().required("Project ID is required"),
  assignedTo: yup.string().required("Assigned To is required"),
});