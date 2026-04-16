import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

interface FoodItem {
  id: string;
  name: string;
  brand?: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  servingSize: string;
  category?: string;
}

// Large local database for instant results
const localFoodDatabase: FoodItem[] = [
  // Proteins
  { id: "1", name: "Chicken Breast (Grilled)", brand: "Generic", calories: 165, protein: 31, carbs: 0, fat: 3.6, servingSize: "100g", category: "meat" },
  { id: "2", name: "Chicken Thigh (Skin-on)", brand: "Generic", calories: 229, protein: 25, carbs: 0, fat: 14, servingSize: "100g", category: "meat" },
  { id: "3", name: "Chicken Wings", brand: "Generic", calories: 203, protein: 30, carbs: 0, fat: 8, servingSize: "100g", category: "meat" },
  { id: "4", name: "Ground Beef (80/20)", brand: "Generic", calories: 254, protein: 17, carbs: 0, fat: 20, servingSize: "100g", category: "meat" },
  { id: "5", name: "Ground Beef (90/10)", brand: "Generic", calories: 176, protein: 20, carbs: 0, fat: 10, servingSize: "100g", category: "meat" },
  { id: "6", name: "Beef Steak (Sirloin)", brand: "Generic", calories: 206, protein: 26, carbs: 0, fat: 11, servingSize: "100g", category: "meat" },
  { id: "7", name: "Beef Steak (Ribeye)", brand: "Generic", calories: 291, protein: 24, carbs: 0, fat: 21, servingSize: "100g", category: "meat" },
  { id: "8", name: "Pork Chop", brand: "Generic", calories: 231, protein: 25, carbs: 0, fat: 14, servingSize: "100g", category: "meat" },
  { id: "9", name: "Pork Tenderloin", brand: "Generic", calories: 143, protein: 26, carbs: 0, fat: 3.5, servingSize: "100g", category: "meat" },
  { id: "10", name: "Bacon", brand: "Generic", calories: 541, protein: 37, carbs: 1.4, fat: 42, servingSize: "100g", category: "meat" },
  { id: "11", name: "Turkey Breast", brand: "Generic", calories: 135, protein: 30, carbs: 0, fat: 1, servingSize: "100g", category: "meat" },
  { id: "12", name: "Ground Turkey", brand: "Generic", calories: 170, protein: 21, carbs: 0, fat: 9, servingSize: "100g", category: "meat" },
  { id: "13", name: "Lamb Chop", brand: "Generic", calories: 258, protein: 25, carbs: 0, fat: 17, servingSize: "100g", category: "meat" },
  { id: "14", name: "Salmon Fillet", brand: "Wild Caught", calories: 208, protein: 20, carbs: 0, fat: 13, servingSize: "100g", category: "fish" },
  { id: "15", name: "Tuna (Canned in Water)", brand: "Generic", calories: 116, protein: 26, carbs: 0, fat: 0.8, servingSize: "100g", category: "fish" },
  { id: "16", name: "Tuna Steak", brand: "Generic", calories: 132, protein: 28, carbs: 0, fat: 1.3, servingSize: "100g", category: "fish" },
  { id: "17", name: "Shrimp", brand: "Generic", calories: 85, protein: 20, carbs: 0.2, fat: 0.5, servingSize: "100g", category: "fish" },
  { id: "18", name: "Tilapia", brand: "Generic", calories: 96, protein: 20, carbs: 0, fat: 1.7, servingSize: "100g", category: "fish" },
  { id: "19", name: "Cod", brand: "Generic", calories: 82, protein: 18, carbs: 0, fat: 0.7, servingSize: "100g", category: "fish" },
  { id: "20", name: "Sardines (Canned)", brand: "Generic", calories: 208, protein: 25, carbs: 0, fat: 11, servingSize: "100g", category: "fish" },

  // Eggs & Dairy
  { id: "21", name: "Egg (Whole)", brand: "Generic", calories: 72, protein: 6, carbs: 0.4, fat: 5, servingSize: "1 large", category: "dairy" },
  { id: "22", name: "Egg Whites", brand: "Generic", calories: 17, protein: 3.6, carbs: 0.2, fat: 0.1, servingSize: "1 large", category: "dairy" },
  { id: "23", name: "Greek Yogurt (Plain)", brand: "Fage", calories: 100, protein: 17, carbs: 6, fat: 0.7, servingSize: "170g", category: "dairy" },
  { id: "24", name: "Greek Yogurt (Vanilla)", brand: "Chobani", calories: 120, protein: 12, carbs: 15, fat: 0, servingSize: "150g", category: "dairy" },
  { id: "25", name: "Whole Milk", brand: "Generic", calories: 149, protein: 8, carbs: 12, fat: 8, servingSize: "1 cup (244ml)", category: "dairy" },
  { id: "26", name: "Skim Milk", brand: "Generic", calories: 83, protein: 8, carbs: 12, fat: 0.2, servingSize: "1 cup (244ml)", category: "dairy" },
  { id: "27", name: "Cheddar Cheese", brand: "Generic", calories: 113, protein: 7, carbs: 0.4, fat: 9, servingSize: "1 slice (28g)", category: "dairy" },
  { id: "28", name: "Mozzarella Cheese", brand: "Generic", calories: 85, protein: 6, carbs: 0.7, fat: 6, servingSize: "1 slice (28g)", category: "dairy" },
  { id: "29", name: "Cottage Cheese (Low-fat)", brand: "Daisy", calories: 163, protein: 28, carbs: 6, fat: 2.3, servingSize: "1 cup", category: "dairy" },
  { id: "30", name: "Cream Cheese", brand: "Philadelphia", calories: 99, protein: 2, carbs: 1.6, fat: 10, servingSize: "2 tbsp (30g)", category: "dairy" },
  { id: "31", name: "Butter", brand: "Generic", calories: 102, protein: 0.1, carbs: 0, fat: 11.5, servingSize: "1 tbsp (14g)", category: "dairy" },
  { id: "32", name: "Whey Protein Powder", brand: "Optimum Nutrition", calories: 120, protein: 24, carbs: 3, fat: 1.5, servingSize: "1 scoop (31g)", category: "supplement" },

  // Grains & Carbs
  { id: "33", name: "White Rice (Cooked)", brand: "Generic", calories: 206, protein: 4.3, carbs: 45, fat: 0.4, servingSize: "1 cup", category: "grain" },
  { id: "34", name: "Brown Rice (Cooked)", brand: "Generic", calories: 216, protein: 5, carbs: 45, fat: 1.8, servingSize: "1 cup", category: "grain" },
  { id: "35", name: "Quinoa (Cooked)", brand: "Generic", calories: 222, protein: 8, carbs: 39, fat: 3.5, servingSize: "1 cup", category: "grain" },
  { id: "36", name: "Oatmeal (Dry)", brand: "Quaker", calories: 150, protein: 5, carbs: 27, fat: 3, servingSize: "40g", category: "grain" },
  { id: "37", name: "Pasta (Cooked)", brand: "Generic", calories: 220, protein: 8, carbs: 43, fat: 1.3, servingSize: "1 cup", category: "grain" },
  { id: "38", name: "Whole Wheat Bread", brand: "Generic", calories: 69, protein: 3.6, carbs: 12, fat: 1.1, servingSize: "1 slice", category: "grain" },
  { id: "39", name: "White Bread", brand: "Generic", calories: 75, protein: 2.7, carbs: 14, fat: 1, servingSize: "1 slice", category: "grain" },
  { id: "40", name: "Tortilla (Flour)", brand: "Mission", calories: 140, protein: 3.5, carbs: 24, fat: 3.5, servingSize: "1 large", category: "grain" },
  { id: "41", name: "Tortilla (Corn)", brand: "Mission", calories: 60, protein: 1.5, carbs: 12, fat: 0.7, servingSize: "1 medium", category: "grain" },
  { id: "42", name: "Bagel", brand: "Generic", calories: 245, protein: 10, carbs: 48, fat: 1.5, servingSize: "1 medium", category: "grain" },
  { id: "43", name: "Pancake", brand: "Generic", calories: 175, protein: 5, carbs: 22, fat: 7, servingSize: "1 large", category: "grain" },
  { id: "44", name: "Granola", brand: "Generic", calories: 471, protein: 10, carbs: 64, fat: 20, servingSize: "100g", category: "grain" },

  // Fruits
  { id: "45", name: "Banana", brand: "Generic", calories: 105, protein: 1.3, carbs: 27, fat: 0.4, servingSize: "1 medium", category: "fruit" },
  { id: "46", name: "Apple", brand: "Generic", calories: 95, protein: 0.5, carbs: 25, fat: 0.3, servingSize: "1 medium", category: "fruit" },
  { id: "47", name: "Orange", brand: "Generic", calories: 62, protein: 1.2, carbs: 15, fat: 0.2, servingSize: "1 medium", category: "fruit" },
  { id: "48", name: "Strawberries", brand: "Generic", calories: 49, protein: 1, carbs: 12, fat: 0.5, servingSize: "1 cup", category: "fruit" },
  { id: "49", name: "Blueberries", brand: "Generic", calories: 84, protein: 1.1, carbs: 21, fat: 0.5, servingSize: "1 cup", category: "fruit" },
  { id: "50", name: "Grapes", brand: "Generic", calories: 104, protein: 1.1, carbs: 27, fat: 0.2, servingSize: "1 cup", category: "fruit" },
  { id: "51", name: "Watermelon", brand: "Generic", calories: 46, protein: 0.9, carbs: 11, fat: 0.2, servingSize: "1 cup diced", category: "fruit" },
  { id: "52", name: "Mango", brand: "Generic", calories: 99, protein: 1.4, carbs: 25, fat: 0.6, servingSize: "1 cup", category: "fruit" },
  { id: "53", name: "Pineapple", brand: "Generic", calories: 82, protein: 0.9, carbs: 22, fat: 0.2, servingSize: "1 cup", category: "fruit" },
  { id: "54", name: "Avocado", brand: "Generic", calories: 234, protein: 2.9, carbs: 12, fat: 21, servingSize: "1 medium", category: "fruit" },
  { id: "55", name: "Peach", brand: "Generic", calories: 59, protein: 1.4, carbs: 14, fat: 0.4, servingSize: "1 medium", category: "fruit" },
  { id: "56", name: "Pear", brand: "Generic", calories: 101, protein: 0.6, carbs: 27, fat: 0.2, servingSize: "1 medium", category: "fruit" },

  // Vegetables
  { id: "57", name: "Broccoli", brand: "Generic", calories: 55, protein: 3.7, carbs: 11, fat: 0.6, servingSize: "1 cup", category: "vegetable" },
  { id: "58", name: "Spinach (Raw)", brand: "Generic", calories: 7, protein: 0.9, carbs: 1.1, fat: 0.1, servingSize: "1 cup", category: "vegetable" },
  { id: "59", name: "Kale", brand: "Generic", calories: 33, protein: 2.9, carbs: 6, fat: 0.6, servingSize: "1 cup", category: "vegetable" },
  { id: "60", name: "Sweet Potato", brand: "Generic", calories: 103, protein: 2.3, carbs: 24, fat: 0.1, servingSize: "1 medium", category: "vegetable" },
  { id: "61", name: "Potato (Baked)", brand: "Generic", calories: 161, protein: 4.3, carbs: 37, fat: 0.2, servingSize: "1 medium", category: "vegetable" },
  { id: "62", name: "Carrots", brand: "Generic", calories: 52, protein: 1.2, carbs: 12, fat: 0.3, servingSize: "1 cup", category: "vegetable" },
  { id: "63", name: "Tomato", brand: "Generic", calories: 22, protein: 1.1, carbs: 4.8, fat: 0.2, servingSize: "1 medium", category: "vegetable" },
  { id: "64", name: "Cucumber", brand: "Generic", calories: 16, protein: 0.7, carbs: 3.6, fat: 0.1, servingSize: "1 cup sliced", category: "vegetable" },
  { id: "65", name: "Bell Pepper", brand: "Generic", calories: 31, protein: 1, carbs: 6, fat: 0.3, servingSize: "1 medium", category: "vegetable" },
  { id: "66", name: "Onion", brand: "Generic", calories: 44, protein: 1.2, carbs: 10, fat: 0.1, servingSize: "1 medium", category: "vegetable" },
  { id: "67", name: "Mushrooms", brand: "Generic", calories: 15, protein: 2.2, carbs: 2.3, fat: 0.2, servingSize: "1 cup sliced", category: "vegetable" },
  { id: "68", name: "Zucchini", brand: "Generic", calories: 19, protein: 1.4, carbs: 3.5, fat: 0.3, servingSize: "1 cup sliced", category: "vegetable" },
  { id: "69", name: "Corn (Cooked)", brand: "Generic", calories: 132, protein: 5, carbs: 29, fat: 1.8, servingSize: "1 cup", category: "vegetable" },
  { id: "70", name: "Green Beans", brand: "Generic", calories: 31, protein: 1.8, carbs: 7, fat: 0.1, servingSize: "1 cup", category: "vegetable" },
  { id: "71", name: "Asparagus", brand: "Generic", calories: 27, protein: 3, carbs: 5, fat: 0.2, servingSize: "1 cup", category: "vegetable" },
  { id: "72", name: "Cauliflower", brand: "Generic", calories: 27, protein: 2, carbs: 5, fat: 0.3, servingSize: "1 cup", category: "vegetable" },

  // Nuts & Seeds
  { id: "73", name: "Almonds", brand: "Generic", calories: 164, protein: 6, carbs: 6, fat: 14, servingSize: "28g (1oz)", category: "nuts" },
  { id: "74", name: "Peanuts", brand: "Generic", calories: 161, protein: 7, carbs: 4.6, fat: 14, servingSize: "28g (1oz)", category: "nuts" },
  { id: "75", name: "Walnuts", brand: "Generic", calories: 185, protein: 4.3, carbs: 3.9, fat: 18, servingSize: "28g (1oz)", category: "nuts" },
  { id: "76", name: "Cashews", brand: "Generic", calories: 157, protein: 5, carbs: 9, fat: 12, servingSize: "28g (1oz)", category: "nuts" },
  { id: "77", name: "Peanut Butter", brand: "Generic", calories: 188, protein: 7, carbs: 6, fat: 16, servingSize: "2 tbsp (32g)", category: "nuts" },
  { id: "78", name: "Almond Butter", brand: "Generic", calories: 196, protein: 7, carbs: 6, fat: 18, servingSize: "2 tbsp (32g)", category: "nuts" },
  { id: "79", name: "Chia Seeds", brand: "Generic", calories: 138, protein: 5, carbs: 12, fat: 9, servingSize: "28g (1oz)", category: "nuts" },
  { id: "80", name: "Flax Seeds", brand: "Generic", calories: 150, protein: 5, carbs: 8, fat: 12, servingSize: "28g (1oz)", category: "nuts" },
  { id: "81", name: "Sunflower Seeds", brand: "Generic", calories: 165, protein: 5.5, carbs: 7, fat: 14, servingSize: "28g (1oz)", category: "nuts" },

  // Legumes
  { id: "82", name: "Black Beans (Cooked)", brand: "Generic", calories: 227, protein: 15, carbs: 41, fat: 0.9, servingSize: "1 cup", category: "legume" },
  { id: "83", name: "Chickpeas (Cooked)", brand: "Generic", calories: 269, protein: 15, carbs: 45, fat: 4.2, servingSize: "1 cup", category: "legume" },
  { id: "84", name: "Lentils (Cooked)", brand: "Generic", calories: 230, protein: 18, carbs: 40, fat: 0.8, servingSize: "1 cup", category: "legume" },
  { id: "85", name: "Kidney Beans (Cooked)", brand: "Generic", calories: 225, protein: 15, carbs: 40, fat: 0.9, servingSize: "1 cup", category: "legume" },
  { id: "86", name: "Edamame", brand: "Generic", calories: 188, protein: 18, carbs: 14, fat: 8, servingSize: "1 cup", category: "legume" },
  { id: "87", name: "Tofu (Firm)", brand: "Generic", calories: 144, protein: 17, carbs: 3, fat: 8, servingSize: "1/2 block (126g)", category: "legume" },
  { id: "88", name: "Hummus", brand: "Generic", calories: 166, protein: 8, carbs: 14, fat: 10, servingSize: "100g", category: "legume" },

  // Beverages
  { id: "89", name: "Orange Juice", brand: "Tropicana", calories: 110, protein: 2, carbs: 26, fat: 0, servingSize: "1 cup (240ml)", category: "beverage" },
  { id: "90", name: "Coca-Cola", brand: "Coca-Cola", calories: 140, protein: 0, carbs: 39, fat: 0, servingSize: "1 can (355ml)", category: "beverage" },
  { id: "91", name: "Coffee (Black)", brand: "Generic", calories: 2, protein: 0.3, carbs: 0, fat: 0, servingSize: "1 cup (240ml)", category: "beverage" },
  { id: "92", name: "Latte (Whole Milk)", brand: "Starbucks", calories: 190, protein: 10, carbs: 19, fat: 7, servingSize: "16oz Grande", category: "beverage" },
  { id: "93", name: "Green Tea", brand: "Generic", calories: 2, protein: 0, carbs: 0.5, fat: 0, servingSize: "1 cup (240ml)", category: "beverage" },
  { id: "94", name: "Protein Shake", brand: "Generic", calories: 160, protein: 30, carbs: 5, fat: 2, servingSize: "1 shake", category: "beverage" },
  { id: "95", name: "Smoothie (Berry)", brand: "Generic", calories: 210, protein: 3, carbs: 48, fat: 1, servingSize: "16oz", category: "beverage" },
  { id: "96", name: "Almond Milk (Unsweetened)", brand: "Generic", calories: 30, protein: 1, carbs: 1, fat: 2.5, servingSize: "1 cup (240ml)", category: "beverage" },

  // Snacks & Prepared
  { id: "97", name: "Protein Bar", brand: "Quest", calories: 190, protein: 21, carbs: 21, fat: 7, servingSize: "1 bar (60g)", category: "snack" },
  { id: "98", name: "Granola Bar", brand: "Nature Valley", calories: 190, protein: 4, carbs: 29, fat: 7, servingSize: "2 bars (42g)", category: "snack" },
  { id: "99", name: "Potato Chips", brand: "Lay's", calories: 160, protein: 2, carbs: 15, fat: 10, servingSize: "28g (1oz)", category: "snack" },
  { id: "100", name: "Dark Chocolate", brand: "Generic", calories: 170, protein: 2, carbs: 13, fat: 12, servingSize: "1oz (28g)", category: "snack" },
  { id: "101", name: "Trail Mix", brand: "Generic", calories: 175, protein: 5, carbs: 16, fat: 11, servingSize: "28g (1oz)", category: "snack" },
  { id: "102", name: "Rice Cakes", brand: "Quaker", calories: 35, protein: 0.7, carbs: 7, fat: 0.3, servingSize: "1 cake", category: "snack" },
  { id: "103", name: "Popcorn (Air-popped)", brand: "Generic", calories: 31, protein: 1, carbs: 6, fat: 0.4, servingSize: "1 cup", category: "snack" },

  // Fast Food & Common Meals
  { id: "104", name: "Pizza Slice (Cheese)", brand: "Generic", calories: 285, protein: 12, carbs: 36, fat: 10, servingSize: "1 large slice", category: "meal" },
  { id: "105", name: "Hamburger", brand: "Generic", calories: 354, protein: 20, carbs: 29, fat: 17, servingSize: "1 burger", category: "meal" },
  { id: "106", name: "Cheeseburger", brand: "McDonald's", calories: 300, protein: 15, carbs: 32, fat: 12, servingSize: "1 burger", category: "meal" },
  { id: "107", name: "French Fries", brand: "Generic", calories: 365, protein: 4, carbs: 48, fat: 17, servingSize: "medium (117g)", category: "meal" },
  { id: "108", name: "Chicken Nuggets", brand: "Generic", calories: 286, protein: 18, carbs: 18, fat: 17, servingSize: "6 pieces", category: "meal" },
  { id: "109", name: "Caesar Salad", brand: "Generic", calories: 180, protein: 10, carbs: 8, fat: 12, servingSize: "1 bowl", category: "meal" },
  { id: "110", name: "Burrito (Chicken)", brand: "Chipotle", calories: 580, protein: 32, carbs: 60, fat: 20, servingSize: "1 burrito", category: "meal" },
  { id: "111", name: "Sushi Roll (California)", brand: "Generic", calories: 255, protein: 9, carbs: 38, fat: 7, servingSize: "8 pieces", category: "meal" },
  { id: "112", name: "Pad Thai", brand: "Generic", calories: 380, protein: 16, carbs: 50, fat: 14, servingSize: "1 serving", category: "meal" },
  { id: "113", name: "Fried Rice", brand: "Generic", calories: 238, protein: 6, carbs: 33, fat: 9, servingSize: "1 cup", category: "meal" },
  { id: "114", name: "Mac & Cheese", brand: "Kraft", calories: 350, protein: 10, carbs: 48, fat: 13, servingSize: "1 cup prepared", category: "meal" },
  { id: "115", name: "Ramen Noodles", brand: "Maruchan", calories: 380, protein: 8, carbs: 52, fat: 14, servingSize: "1 package", category: "meal" },

  // Condiments & Oils
  { id: "116", name: "Olive Oil", brand: "Generic", calories: 119, protein: 0, carbs: 0, fat: 14, servingSize: "1 tbsp (14ml)", category: "oil" },
  { id: "117", name: "Coconut Oil", brand: "Generic", calories: 121, protein: 0, carbs: 0, fat: 14, servingSize: "1 tbsp (14ml)", category: "oil" },
  { id: "118", name: "Honey", brand: "Generic", calories: 64, protein: 0.1, carbs: 17, fat: 0, servingSize: "1 tbsp (21g)", category: "condiment" },
  { id: "119", name: "Ketchup", brand: "Heinz", calories: 20, protein: 0, carbs: 5, fat: 0, servingSize: "1 tbsp", category: "condiment" },
  { id: "120", name: "Mayonnaise", brand: "Hellmann's", calories: 94, protein: 0.1, carbs: 0.1, fat: 10, servingSize: "1 tbsp", category: "condiment" },
  { id: "121", name: "Soy Sauce", brand: "Kikkoman", calories: 8, protein: 1, carbs: 1, fat: 0, servingSize: "1 tbsp", category: "condiment" },
  { id: "122", name: "Ranch Dressing", brand: "Hidden Valley", calories: 129, protein: 0.4, carbs: 2, fat: 13, servingSize: "2 tbsp", category: "condiment" },

  // Breakfast
  { id: "123", name: "Cereal (Cheerios)", brand: "General Mills", calories: 100, protein: 3, carbs: 20, fat: 2, servingSize: "1 cup (28g)", category: "breakfast" },
  { id: "124", name: "Cereal (Frosted Flakes)", brand: "Kellogg's", calories: 110, protein: 1, carbs: 26, fat: 0, servingSize: "3/4 cup (30g)", category: "breakfast" },
  { id: "125", name: "Waffle (Frozen)", brand: "Eggo", calories: 95, protein: 2, carbs: 15, fat: 3, servingSize: "1 waffle", category: "breakfast" },
  { id: "126", name: "English Muffin", brand: "Thomas'", calories: 130, protein: 5, carbs: 25, fat: 1, servingSize: "1 muffin", category: "breakfast" },
  { id: "127", name: "Croissant", brand: "Generic", calories: 231, protein: 5, carbs: 26, fat: 12, servingSize: "1 medium", category: "breakfast" },

  // Desserts
  { id: "128", name: "Ice Cream (Vanilla)", brand: "Generic", calories: 207, protein: 3.5, carbs: 24, fat: 11, servingSize: "1/2 cup", category: "dessert" },
  { id: "129", name: "Chocolate Chip Cookie", brand: "Generic", calories: 78, protein: 1, carbs: 9, fat: 4.5, servingSize: "1 cookie", category: "dessert" },
  { id: "130", name: "Brownie", brand: "Generic", calories: 227, protein: 3, carbs: 36, fat: 9, servingSize: "1 piece", category: "dessert" },
  { id: "131", name: "Cheesecake", brand: "Generic", calories: 321, protein: 6, carbs: 26, fat: 22, servingSize: "1 slice", category: "dessert" },
  { id: "132", name: "Donut (Glazed)", brand: "Krispy Kreme", calories: 190, protein: 2, carbs: 22, fat: 11, servingSize: "1 donut", category: "dessert" },
];

export default function SearchFoods() {
  const { user } = useAuth();
  const [query, setQuery] = useState("");
  const [localResults, setLocalResults] = useState<FoodItem[]>(localFoodDatabase.slice(0, 20));
  const [aiResults, setAiResults] = useState<FoodItem[]>([]);
  const [searching, setSearching] = useState(false);
  const [addingId, setAddingId] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const { toast } = useToast();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) {
      setLocalResults(localFoodDatabase.slice(0, 20));
      setAiResults([]);
      setHasSearched(false);
      return;
    }

    // Instant local results
    const filtered = localFoodDatabase.filter(
      food =>
        food.name.toLowerCase().includes(q.toLowerCase()) ||
        food.brand?.toLowerCase().includes(q.toLowerCase()) ||
        food.category?.toLowerCase().includes(q.toLowerCase())
    );
    setLocalResults(filtered);
    setHasSearched(true);

    // AI-powered search for more results
    setSearching(true);
    setAiResults([]);
    try {
      const { data, error } = await supabase.functions.invoke("search-food", {
        body: { query: q },
      });

      if (error) throw error;
      if (data?.error) {
        toast({ title: "Search note", description: data.error, variant: "destructive" });
        return;
      }

      const foods: FoodItem[] = (data?.foods || []).map((f: any, i: number) => ({
        id: `ai-${i}`,
        name: f.name,
        brand: f.brand || "Generic",
        calories: f.calories,
        protein: f.protein,
        carbs: f.carbs,
        fat: f.fat,
        servingSize: f.serving_size,
        category: f.category,
      }));

      // Filter out duplicates already in local results
      const localNames = new Set(filtered.map(f => f.name.toLowerCase()));
      const uniqueAi = foods.filter(f => !localNames.has(f.name.toLowerCase()));
      setAiResults(uniqueAi);
    } catch (err) {
      console.error("AI search error:", err);
    } finally {
      setSearching(false);
    }
  };

  const getMealType = () => {
    const hour = new Date().getHours();
    if (hour < 10) return "breakfast";
    if (hour < 14) return "lunch";
    if (hour < 17) return "snack";
    return "dinner";
  };

  const addFood = async (food: FoodItem) => {
    if (!user) return;
    setAddingId(food.id);

    const { error } = await supabase.from("food_logs").insert({
      user_id: user.id,
      name: food.name,
      calories: food.calories,
      protein: food.protein,
      carbs: food.carbs,
      fat: food.fat,
      serving_size: food.servingSize,
      meal_type: getMealType(),
    });

    if (error) {
      toast({ title: "Error", description: "Failed to add food.", variant: "destructive" });
    } else {
      toast({ title: "Food added! 🎉", description: `${food.name} added to your log.` });
    }
    setAddingId(null);
  };

  const allResults = [...localResults, ...aiResults];

  const renderFoodCard = (food: FoodItem, index: number) => (
    <motion.div
      key={food.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.03, 0.5) }}
      className="glass-card p-4 hover:shadow-medium transition-all"
    >
      <div className="flex items-center justify-between">
        <div className="flex-1 min-w-0">
          <div className="font-semibold truncate">{food.name}</div>
          {food.brand && (
            <div className="text-sm text-muted-foreground">{food.brand}</div>
          )}
          <div className="text-sm text-muted-foreground mt-1">{food.servingSize}</div>
        </div>
        <div className="flex items-center gap-4 flex-shrink-0">
          <div className="text-right">
            <div className="font-bold text-calories">{food.calories}</div>
            <div className="text-xs text-muted-foreground">cal</div>
          </div>
          <div className="hidden sm:flex gap-3 text-center text-sm">
            <div>
              <div className="font-medium text-protein">{food.protein}g</div>
              <div className="text-xs text-muted-foreground">protein</div>
            </div>
            <div>
              <div className="font-medium text-carbs">{food.carbs}g</div>
              <div className="text-xs text-muted-foreground">carbs</div>
            </div>
            <div>
              <div className="font-medium text-fat">{food.fat}g</div>
              <div className="text-xs text-muted-foreground">fat</div>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => addFood(food)}
            disabled={addingId === food.id}
          >
            <Plus className={`w-5 h-5 ${addingId === food.id ? "animate-spin" : ""}`} />
          </Button>
        </div>
      </div>
    </motion.div>
  );

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold">Search Foods</h1>
          <p className="text-muted-foreground">
            Search 130+ foods locally + AI-powered results for anything else
          </p>
        </div>

        {/* Search bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-4"
        >
          <form onSubmit={handleSearch} className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search foods, brands, or categories..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button type="submit" variant="hero" disabled={searching}>
              {searching ? <Loader2 className="w-4 h-4 animate-spin" /> : "Search"}
            </Button>
          </form>
        </motion.div>

        {/* Results */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-3"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">
              {allResults.length} Result{allResults.length !== 1 ? "s" : ""}
              {searching && " (searching for more...)"}
            </h2>
          </div>

          {localResults.map((food, index) => renderFoodCard(food, index))}

          {aiResults.length > 0 && (
            <>
              <div className="flex items-center gap-2 pt-2">
                <div className="h-px flex-1 bg-border" />
                <span className="text-xs text-muted-foreground font-medium px-2">AI-Powered Results</span>
                <div className="h-px flex-1 bg-border" />
              </div>
              {aiResults.map((food, index) => renderFoodCard(food, localResults.length + index))}
            </>
          )}

          {searching && (
            <div className="glass-card p-6 text-center">
              <Loader2 className="w-8 h-8 mx-auto mb-2 text-primary animate-spin" />
              <p className="text-sm text-muted-foreground">Searching AI database for more results...</p>
            </div>
          )}

          {allResults.length === 0 && !searching && hasSearched && (
            <div className="glass-card p-8 text-center">
              <p className="text-muted-foreground">No foods found. Try a different search term.</p>
            </div>
          )}
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
