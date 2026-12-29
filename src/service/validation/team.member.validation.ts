import * as yup from "yup";

export const registerSchema = yup.object({
  name: yup
    .string()
    .trim()
    .min(3, "Name must be at least 3 characters")
    .required("Enter name"),
  email: yup
    .string()
    .trim()
    .email("Enter a valid email")
    .required("Enter email"),
  password: yup
    .string()
    .min(8, "Password must be at least 8 characters")
    .required("Enter password"),
  dateOfBirth: yup
    .string()
    .required("Select date of birth")
    .test("past", "Date of birth cannot be in future", (value) =>
      value ? new Date(value) < new Date() : false
    ),
});

export const loginSchema = yup.object({
  email: yup
    .string()
    .trim()
    .email("Enter a valid email")
    .required("Enter email"),
  password: yup.string().required("Enter password"),
});

export const forgotSchema = yup.object({
  email: yup
    .string()
    .trim()
    .email("Enter a valid email")
    .required("Enter email"),
});

export const resetSchema = yup.object({
  password: yup
    .string()
    .min(8, "Password must be at least 8 characters")
    .required("Enter password"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords do not match")
    .required("Confirm password"),
});

export const profileSchema = yup.object({
  name: yup
    .string()
    .trim()
    .min(3, "Name must be at least 3 characters")
    .required("Enter name"),
  dateOfBirth: yup
    .string()
    .required("Select date of birth")
    .test("past", "Date of birth cannot be in future", (value) =>
      value ? new Date(value) < new Date() : false
    ),
});

export const photoSchema = yup
  .mixed<File>()
  .required("Select a picture")
  .test("type", "Only image file allowed", (file) =>
    file ? file.type.startsWith("image/") : false
  )
  .test("size", "Image must be under 5 MB", (file) =>
    file ? file.size <= 5 * 1024 * 1024 : false
  );

export type RegisterInput = yup.InferType<typeof registerSchema>;
export type LoginInput = yup.InferType<typeof loginSchema>;
export type ProfileInput = yup.InferType<typeof profileSchema>;