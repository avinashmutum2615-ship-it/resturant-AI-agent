import { DynamicStructuredTool } from "@langchain/core/tools";
import Menu from "../models/Menu.js";
import { z } from "zod";


export const updateMenuTool = new DynamicStructuredTool({
    name: "update_menu",
    description:
"Use this tool whenever the user asks to change, update, modify, replace, or edit the breakfast, lunch, or dinner menu.",
    schema: z.object({
                        meal: z.string().describe("breakfast, lunch, dinner"),
                        items: z.array(z.string()).describe("New menu items"),
                    }),

         func: async ({meal, items}) => {
            const updateMenu = await Menu.findOneAndUpdate(
                {meal: meal.toLowerCase()},
                {items},
                {new: true}
            )
            if (!updateMenu){
                return `No ${meal} menu found`;
            }
            return `Successfully updated the ${meal} menu`;
         }
    
})