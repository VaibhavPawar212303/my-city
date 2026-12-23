import { auth } from "@clerk/nextjs/server";

// Vaibhav Pawar's user in the production Clerk instance. The only account allowed to use owner tools.
// shortcut: hard-coded single owner; move to Clerk publicMetadata (role: "owner") if a second person needs access.
export const OWNER_USER_ID = "user_3JGGo5askM9CoZU32jQQlFj0R89";

export const isOwner = async () => (await auth()).userId === OWNER_USER_ID;
