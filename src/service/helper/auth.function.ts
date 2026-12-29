import { account, tableDB } from "@/lib/appwriteConfig";
import {  setCookie} from 'cookies-next';

import {
  LoginPayload,
  RegisterPayload,
} from "@/types/interface/auth.interface";
import { ID, Query } from "appwrite";

export const registerUserFns = async (data: RegisterPayload) => {
  try {
    // console.log("data comming in register fns", data);
    const auth_user = await account.create({
      userId: ID.unique(),
      name: data.name,
      email: data.email,
      password: data.password,
    });
    // console.log("authentication done:", auth_user);
    const response = await tableDB.createRow({
      databaseId: process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
      tableId: process.env.NEXT_PUBLIC_APPWRITE_USER_TABLE_ID!,
      rowId: auth_user.$id,
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        password: data.password,
        role: "team-member",
      },
    });
    // console.log("response in register fns", response);
    return {
      success: true,
      message: "Register Successfully",
      data: response,
    };
  } catch (error: any) {
    // console.log("error coming register fns", error);
    return {
      success: false,
      message: error.message,
    };
  }
};

export const loginUserFns = async (data: LoginPayload) => {
  try {
    console.log("data comming in login fns", data);
    const userlist = await tableDB.listRows({
      databaseId: process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID!,
      tableId: process.env.NEXT_PUBLIC_APPWRITE_USER_TABLE_ID!,
      queries: [Query.equal("email", data.email)],
    });
    console.log("userlist", userlist);
    if (userlist?.total === 0) {
      return {
        success: false,
        message: "User not register!!",
      };
    }
    const login_details = await account.createEmailPasswordSession({
      email: data.email,
      password: data.password,
    });
    console.log("login_details in login fns", login_details);
    if(login_details){
      setCookie("token", "true", {
        maxAge: 1
      });
      setCookie("role", userlist?.rows?.[0]?.role, {
        maxAge: 1
      })
      setCookie("userDetails", userlist?.rows?.[0], {
        maxAge: 1
      })
    }
    return {
      success: true,
      message: "Login Successfully",
      data: userlist?.rows?.[0],
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message,
    };
  }
};
