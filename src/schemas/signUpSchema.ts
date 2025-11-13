import {z} from "zod"


export const userNameValidation = z
.string()
.min(2 ,"username must be atleast 2 characters")
.max(2 ,"username must be no more then 20 characters")
.regex(/^[a-zA-Z0-9_]+$/, "Username must not contain special characters");


export const signupSchema = z.object({
      username : userNameValidation,
      email : z.email({ message : "please enter a vail email" }),
      password : z.string().min(6 ,  {message : "Password atleast must be 6 characters"})
})