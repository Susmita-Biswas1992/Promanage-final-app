"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { AppDispatch, RootState } from "@/store/store";
import { storage } from "@/lib/appwriteConfig";
import {
  register,
  login,
  fetchMe,
  logout,
  forgotPassword,
  updateProfile,
  uploadPhoto,
  setMessage,
} from "@/store/slice/team.auth.slice";
import {
  registerSchema,
  loginSchema,
  forgotSchema,
  profileSchema,
  photoSchema,
} from "@/service/validation/team.member.validation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const BUCKET = process.env.NEXT_PUBLIC_BUCKET_ID!;

export default function TeamProfile() {
  const dispatch = useDispatch<AppDispatch>();
  const { user, message, loading } = useSelector(
    (state: RootState) => state.teamMember,
  );
  const [mode, setMode] = useState<"register" | "login">("register");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [editName, setEditName] = useState("");
  const [editDob, setEditDob] = useState("");

  useEffect(() => {
    dispatch(fetchMe());
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      setEditName(user.name);
      setEditDob(user.dateOfBirth || "");
    }
  }, [user]);

  const handleSubmit = async () => {
    try {
      if (mode === "register") {
        const data = await registerSchema.validate({
          name,
          email,
          password,
          dateOfBirth,
        });
        dispatch(register(data));
      } else {
        const data = await loginSchema.validate({ email, password });
        dispatch(login(data));
      }
    } catch (error: any) {
      dispatch(setMessage(error.message));
    }
  };

  const handleForgot = async () => {
    try {
      const data = await forgotSchema.validate({ email });
      dispatch(forgotPassword(data.email));
    } catch (error: any) {
      dispatch(setMessage(error.message));
    }
  };

  const handleSave = async () => {
    try {
      const data = await profileSchema.validate({
        name: editName,
        dateOfBirth: editDob,
      });
      dispatch(updateProfile(data));
    } catch (error: any) {
      dispatch(setMessage(error.message));
    }
  };

  const handlePhoto = async (file?: File) => {
    try {
      const validFile = await photoSchema.validate(file);
      dispatch(uploadPhoto(validFile));
    } catch (error: any) {
      dispatch(setMessage(error.message));
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="p-5 space-y-6 max-w-md mx-auto"
    >
      <h1 className="text-2xl font-bold">Team Member Profile</h1>
      {message && <Badge variant="secondary">{message}</Badge>}

      {!user && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              {mode === "register" ? "Create Profile" : "Login"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {mode === "register" && (
              <>
                <Input
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <div className="space-y-1">
                  <label className="text-sm text-muted-foreground">
                    Date of Birth
                  </label>
                  <Input
                    type="date"
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                  />
                </div>
              </>
            )}
            <Input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button
              className="w-full"
              disabled={loading}
              onClick={handleSubmit}
            >
              {mode === "register" ? "Register" : "Login"}
            </Button>
            <div className="flex justify-between text-sm">
              <button
                className="underline"
                onClick={() =>
                  setMode(mode === "register" ? "login" : "register")
                }
              >
                {mode === "register"
                  ? "Already have account? Login"
                  : "New here? Register"}
              </button>
              <button className="underline" onClick={handleForgot}>
                Forgot password
              </button>
            </div>
          </CardContent>
        </Card>
      )}

      {user && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">My Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {user.photo ? (
              <img
                src={storage
                  .getFileView({ bucketId: BUCKET, fileId: user.photo })
                  .toString()}
                alt="profile"
                className="w-24 h-24 rounded-full object-cover"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center text-2xl font-bold">
                {user.name.charAt(0)}
              </div>
            )}
            <Input
              type="file"
              accept="image/*"
              onChange={(e) => handlePhoto(e.target.files?.[0])}
            />
            <p>
              <b>Team Member ID:</b> {user.$id}
            </p>
            <p>
              <b>Email:</b> {user.email}
            </p>
            <p>
              <b>Password:</b> ••••••
            </p>
            <p>
              <b>Role:</b> {user.role}
            </p>
            <Input
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              placeholder="Name"
            />
            <Input
              type="date"
              value={editDob}
              onChange={(e) => setEditDob(e.target.value)}
            />
            <div className="flex gap-3">
              <Button onClick={handleSave}>Save</Button>
              <Button variant="outline" onClick={() => dispatch(logout())}>
                Logout
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </motion.div>
  );
}
