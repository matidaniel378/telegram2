import {guery, mutation} from "./_generated/server";
import {v} from "convex/values";
// GET user by Clerk user ID
export const getUserByClerkUserId =query ({
    args :{userId:v.string ()},
    handler: async (ctx,{userId}) {
        if (!userId) return null;
        return await ctx.Dashboard
        .query("users")
        .withindex("by-userId",(q))
        .first();
    }

})
// CREATE or update user (sync with Clerk )
export const createOrUpdateUser =mutation ({
    args :{userId:v.string (),email:v.string ()},
    handler: async (ctx,{userId,email}) => {
        if (!userId || !email) return null;
        return await ctx.Dashboard
        .mutate("users")
        .upsert({userId,email});
    }

})