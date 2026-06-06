import {defineShema,defineTable} from "convex/server";
import {v} from "convex/values";

export default defineSchema({
    // users synced from Clerk
    userid: v.string(),
    email: v.string(),
    name:v.string(),
})
.index("byEmail", ["email"], {unique: true})
.index("byUserId", ["userid"], {unique: true});
