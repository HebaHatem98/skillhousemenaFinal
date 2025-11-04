import * as zod from "zod"

export const formScheme = zod.object ({
  name: zod.string()
        .nonempty('Name is required')
        .min(3,"Name must be at least 3 characters long")
        .max(20, "Name must be 20 characters long at most"),
  email: zod.string()
        .nonempty('Email is required')
        .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ , "Invalid Email Address"),
  organization: zod.string()
                .nonempty('Organization is required')
                .min(3,"Organization name must be at least 3 characters long")
                .max(20, "Organization name must be 20 characters long at most"),

  message: zod.string()
           .nonempty('Message is required')
           .max(200, "Message must be 200 characters long at most"),
       
})