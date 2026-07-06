import { DynamicStructuredTool } from '@langchain/core/tools';
import { z } from 'zod';
import Menu from '../models/Menu.js';



export const getMenuTool = new DynamicStructuredTool ({
    name: 'get_menu',
    description: "Get the resturant menu for breakfast, luch, or dinner.",

    schema: z.object({
        meal: z.string().describe("breakfast, lunch, or dinner"),
    }),

    func: async ({ meal }) => {
        const menu = await Menu.findOne({
            meal: meal.toLowerCase(),
        })
        if (!menu) {
            return "Menu not found";
        }
        return JSON.stringify(menu.items)
    }
})