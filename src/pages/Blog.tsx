import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { Calendar, Clock, ArrowRight, Tag } from "lucide-react";

interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  content: string;
}

const blogPosts: BlogPost[] = [
  {
    slug: "ai-revolution-nutrition-tracking",
    title: "How AI Is Revolutionizing Nutrition Tracking",
    excerpt: "Gone are the days of manually searching food databases. Discover how artificial intelligence is making calorie counting as easy as taking a photo.",
    date: "2026-03-01",
    readTime: "5 min read",
    category: "Technology",
    content: `Nutrition tracking has come a long way from handwritten food diaries and calorie-counting spreadsheets. Today, artificial intelligence is fundamentally changing how we understand and log what we eat.

## The Problem with Traditional Tracking

For decades, calorie counting meant tedious manual entry: weighing food on a scale, searching through massive databases, and guessing portion sizes. Studies show that manual food logging has an error rate of 30-50%, making the data nearly useless for precise nutrition goals.

Most people abandon traditional tracking apps within the first two weeks. The friction is simply too high for sustainable use.

## Enter Computer Vision

Modern AI models can now identify foods from photographs with remarkable accuracy. By training neural networks on millions of labeled food images, these systems can distinguish between a grilled chicken breast and a fried one, estimate portion sizes from visual cues, and even identify individual ingredients in complex dishes.

## How NutriSnap Uses AI

At NutriSnap, we've built our food recognition engine on top of state-of-the-art vision models. When you snap a photo of your meal, our system:

1. **Identifies each food item** on the plate
2. **Estimates portion sizes** using visual depth analysis
3. **Cross-references** with USDA nutritional databases
4. **Delivers accurate macros** in under 3 seconds

The result? Calorie tracking that takes seconds instead of minutes, with accuracy that rivals a professional dietitian.

## What's Next

The future of AI nutrition is even more exciting. We're working on real-time video analysis, personalized meal suggestions based on your goals, and integration with grocery delivery services to automate healthy eating entirely.

The days of tedious food logging are numbered. AI is making nutrition awareness accessible to everyone.`,
  },
  {
    slug: "understanding-macros-complete-guide",
    title: "Understanding Macros: The Complete Beginner's Guide",
    excerpt: "Protein, carbs, and fats — what are macronutrients, why do they matter, and how should you balance them? Everything you need to know in one guide.",
    date: "2026-02-20",
    readTime: "7 min read",
    category: "Nutrition",
    content: `If you've spent any time in the fitness world, you've heard the term "macros." But what exactly are macronutrients, and why do they matter more than just counting calories?

## The Three Macronutrients

Every food you eat is made up of three primary macronutrients:

### Protein (4 calories per gram)
Protein is the building block of muscle, skin, hormones, and enzymes. It's essential for muscle repair after exercise, immune function, and keeping you feeling full. Good sources include chicken, fish, eggs, Greek yogurt, tofu, and legumes.

**How much do you need?** Most experts recommend 0.7-1g per pound of body weight for active individuals.

### Carbohydrates (4 calories per gram)
Carbs are your body's preferred energy source. They fuel your brain, muscles, and central nervous system. Not all carbs are equal — complex carbs (oats, sweet potatoes, brown rice) provide sustained energy, while simple carbs (sugar, white bread) cause rapid blood sugar spikes.

**How much do you need?** This varies widely based on activity level. Athletes may need 2-3g per pound of body weight, while sedentary individuals may do well with less.

### Fat (9 calories per gram)
Dietary fat is essential for hormone production, vitamin absorption, brain function, and cell membrane integrity. Healthy fats come from avocados, nuts, olive oil, and fatty fish. Limit saturated fats and avoid trans fats.

**How much do you need?** Aim for 0.3-0.5g per pound of body weight as a baseline.

## Why Macros Matter More Than Calories

Two diets of 2,000 calories can produce vastly different results. A diet of 2,000 calories from protein-rich whole foods will build muscle and keep you satiated, while 2,000 calories of processed carbs and sugar will spike insulin, increase fat storage, and leave you hungry.

## Finding Your Ideal Macro Split

There's no one-size-fits-all ratio. Here are common starting points:

- **Fat loss:** 40% protein, 30% carbs, 30% fat
- **Muscle gain:** 30% protein, 45% carbs, 25% fat
- **Maintenance:** 30% protein, 40% carbs, 30% fat

## How NutriSnap Helps

NutriSnap automatically breaks down every meal into its macro components. Set your goals, snap your meals, and we'll show you exactly where you stand — no math required.

The key is consistency over perfection. Track for a week, observe patterns, and adjust. Your body will tell you what works.`,
  },
  {
    slug: "meal-prep-busy-professionals",
    title: "5 Meal Prep Strategies for Busy Professionals",
    excerpt: "No time to cook? These five proven meal prep strategies will help you eat healthy all week with just 2 hours of cooking on Sunday.",
    date: "2026-02-10",
    readTime: "6 min read",
    category: "Lifestyle",
    content: `Between meetings, deadlines, and commutes, healthy eating often falls to the bottom of the priority list. But with smart meal prep, you can eat nutritious meals all week without spending hours in the kitchen every day.

## Strategy 1: The Batch Cook Method

Pick 2-3 proteins (chicken breast, ground turkey, salmon), 2-3 carb sources (rice, sweet potatoes, quinoa), and 3-4 vegetables. Cook everything in bulk on Sunday.

**Time required:** 2 hours
**Meals covered:** 10-12 meals

The key is simplicity. Bake chicken breasts at 400°F for 22 minutes. Cook rice in a rice cooker. Roast vegetables on sheet pans. Everything runs in parallel.

## Strategy 2: The Freezer Stockpile

Prepare freezer-friendly meals like chili, stir-fry bases, soups, and marinated proteins. Vacuum seal and freeze. Each morning, move tomorrow's meal to the fridge to thaw.

**Best for:** People who get bored eating the same thing all week.

## Strategy 3: The Mix-and-Match Bowl

Prepare components, not complete meals. Keep cooked grains, roasted vegetables, proteins, and sauces in separate containers. At mealtime, assemble a custom bowl in 2 minutes.

**Popular combos:**
- Chicken + rice + roasted broccoli + teriyaki sauce
- Salmon + quinoa + spinach + lemon tahini
- Ground turkey + sweet potato + black beans + salsa

## Strategy 4: The Overnight Prep

Some meals require zero cooking. Overnight oats, chia pudding, and cold salads can be assembled the night before.

**Overnight oats formula:** 1/2 cup oats + 1/2 cup milk + 1 tbsp chia seeds + toppings. Refrigerate 6+ hours.

## Strategy 5: The Smart Shortcut

Use pre-cut vegetables, rotisserie chicken, microwavable rice packets, and pre-washed salad kits. It's not cheating — it's efficiency.

## Track Your Prep with NutriSnap

Once your meals are prepped, snap a photo of each container with NutriSnap. We'll calculate the nutrition for each meal, so you know exactly what you're eating all week. You can even duplicate entries for repeat meals — log once, eat all week.

The best diet is one you can actually stick to. Meal prep makes that possible.`,
  },
  {
    slug: "hydration-impact-on-fitness",
    title: "Why Hydration Is the Most Underrated Part of Fitness",
    excerpt: "Most people focus on diet and exercise but forget the most fundamental nutrient: water. Here's how proper hydration transforms your performance and health.",
    date: "2026-01-28",
    readTime: "4 min read",
    category: "Health",
    content: `You can survive weeks without food but only days without water. Yet most people walk around chronically dehydrated without realizing it. Here's why water deserves as much attention as your macros.

## The Hidden Impact of Dehydration

Even mild dehydration (1-2% body weight loss) causes measurable decline in:

- **Physical performance:** Strength drops by up to 20%, endurance suffers significantly
- **Cognitive function:** Concentration, memory, and mood all deteriorate
- **Metabolism:** Your body burns fewer calories when dehydrated
- **Recovery:** Muscle repair slows, soreness increases
- **Appetite regulation:** Thirst is often mistaken for hunger, leading to overeating

## How Much Water Do You Really Need?

The old "8 glasses a day" rule is a rough starting point, but your needs depend on body size, activity level, climate, and diet.

**A better formula:** Drink half your body weight (in pounds) in ounces of water daily. If you weigh 160 lbs, aim for 80 oz (about 10 cups). Add 16-20 oz for every hour of exercise.

## Signs You're Not Drinking Enough

- Dark yellow urine (aim for pale straw color)
- Frequent headaches
- Fatigue and low energy
- Dry skin and lips
- Dizziness when standing

## Hydration Hacks That Actually Work

1. **Start your morning with 16 oz of water** before coffee or food
2. **Keep a water bottle visible** at all times — out of sight, out of mind
3. **Set reminders** using NutriSnap's water tracking feature
4. **Eat water-rich foods:** cucumbers (96% water), watermelon (92%), strawberries (91%)
5. **Add flavor naturally:** lemon, cucumber slices, mint, or berries

## Water and Weight Loss

Studies show that drinking 500ml of water before meals reduces calorie intake by 13%. Water also boosts your metabolic rate by 24-30% for up to 90 minutes after drinking.

## Track It Like You Track Calories

At NutriSnap, we built water tracking into the dashboard because hydration is just as important as your food intake. Log your glasses throughout the day and watch your energy, performance, and mood improve.

Water isn't glamorous, but it might be the single most impactful change you can make for your health.`,
  },
  {
    slug: "common-calorie-counting-mistakes",
    title: "7 Common Calorie Counting Mistakes (And How to Fix Them)",
    excerpt: "Tracking calories but not seeing results? You're probably making one of these seven mistakes that sabotage even the most disciplined trackers.",
    date: "2026-01-15",
    readTime: "6 min read",
    category: "Tips",
    content: `You've been diligently tracking every meal, hitting your calorie targets, and yet the scale won't budge. Before you blame your metabolism, check if you're making one of these common tracking errors.

## Mistake 1: Ignoring Cooking Oils and Sauces

That "healthy salad" might be 300 calories — or 700, depending on how much olive oil and dressing you add. A single tablespoon of olive oil adds 119 calories. Most people use 2-3 tablespoons without thinking about it.

**Fix:** Measure oils and dressings with actual measuring spoons. Log them as separate items.

## Mistake 2: Eyeballing Portion Sizes

Humans are terrible at estimating portions. Studies show we underestimate serving sizes by 40-60% on average. That "cup of rice" is probably 1.5 cups.

**Fix:** Use a food scale for the first two weeks. Once you calibrate your eye, you'll be much more accurate. Or use NutriSnap's AI — it estimates portions visually with far greater accuracy than the human eye.

## Mistake 3: Not Tracking "Small" Bites

A handful of nuts here, a bite of your partner's dessert there, a splash of cream in your coffee. These "BLTs" (bites, licks, and tastes) can add 300-500 untracked calories per day.

**Fix:** If it goes in your mouth, it goes in your tracker. No exceptions.

## Mistake 4: Trusting Restaurant Calorie Counts

Restaurant portions are notoriously inconsistent. That menu item listed at 500 calories could easily be 700-800 in practice. Chefs don't measure ingredients precisely.

**Fix:** Add a 20-30% buffer when logging restaurant meals. It's better to overestimate than underestimate.

## Mistake 5: Forgetting Liquid Calories

A latte has 190 calories. A glass of orange juice has 110. Two glasses of wine add 250. Liquids don't trigger fullness the same way food does, making them a hidden calorie bomb.

**Fix:** Log every beverage. Switch to black coffee, water, or zero-calorie drinks when possible.

## Mistake 6: Using Generic Database Entries

"Chicken" could mean a 100-calorie grilled breast or a 400-calorie fried thigh. Generic entries are vague and lead to massive miscounting.

**Fix:** Be specific. Search for "chicken breast grilled skinless" rather than just "chicken." NutriSnap's AI handles this automatically by identifying exactly what type of preparation it sees.

## Mistake 7: Weekend Amnesia

Tracking perfectly Monday through Friday, then "taking the weekend off" can erase your entire weekly deficit. Two days of untracked eating can easily add 3,000-4,000 extra calories.

**Fix:** Track every day, including weekends, holidays, and social events. Consistency beats perfection.

## The Bottom Line

Calorie counting works — but only when it's accurate. Fix these common mistakes, and you'll be amazed at how quickly your results improve. NutriSnap's AI-powered tracking eliminates many of these errors automatically, giving you the accuracy you need without the tedium.`,
  },
];

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  if (selectedPost) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24 pb-16">
          <article className="container mx-auto px-4 max-w-3xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <button
                onClick={() => setSelectedPost(null)}
                className="text-sm text-primary hover:underline mb-6 inline-block"
              >
                ← Back to Blog
              </button>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-medium bg-primary/10 text-primary px-2.5 py-1 rounded-full">{selectedPost.category}</span>
                <span className="text-sm text-muted-foreground flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{new Date(selectedPost.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
                <span className="text-sm text-muted-foreground flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{selectedPost.readTime}</span>
              </div>
              <h1 className="font-display text-3xl md:text-4xl font-bold mb-8">{selectedPost.title}</h1>
              <div className="prose prose-lg dark:prose-invert max-w-none">
                {selectedPost.content.split("\n\n").map((block, i) => {
                  if (block.startsWith("## ")) {
                    return <h2 key={i} className="font-display text-xl font-bold mt-8 mb-4">{block.replace("## ", "")}</h2>;
                  }
                  if (block.startsWith("### ")) {
                    return <h3 key={i} className="font-display text-lg font-semibold mt-6 mb-3">{block.replace("### ", "")}</h3>;
                  }
                  if (block.startsWith("- ") || block.startsWith("1. ")) {
                    const items = block.split("\n").filter(Boolean);
                    return (
                      <ul key={i} className="list-disc pl-6 space-y-1 text-muted-foreground mb-4">
                        {items.map((item, j) => (
                          <li key={j}>{item.replace(/^[-\d.]+\s*\*?\*?/, "").replace(/\*\*/g, "")}</li>
                        ))}
                      </ul>
                    );
                  }
                  if (block.startsWith("**") && block.endsWith("**")) {
                    return <p key={i} className="font-semibold text-foreground mb-4">{block.replace(/\*\*/g, "")}</p>;
                  }
                  return <p key={i} className="text-muted-foreground leading-relaxed mb-4">{block.replace(/\*\*/g, "")}</p>;
                })}
              </div>
            </motion.div>
          </article>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <section className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              The NutriSnap <span className="text-primary">Blog</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Tips, science, and stories to help you eat smarter and live healthier.
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-6">
            {blogPosts.map((post, i) => (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => setSelectedPost(post)}
                className="glass-card p-6 cursor-pointer hover:shadow-medium transition-all group"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-medium bg-primary/10 text-primary px-2.5 py-1 rounded-full flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    {post.category}
                  </span>
                  <span className="text-sm text-muted-foreground flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </span>
                  <span className="text-sm text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readTime}
                  </span>
                </div>
                <h2 className="font-display text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {post.title}
                </h2>
                <p className="text-muted-foreground text-sm mb-3">{post.excerpt}</p>
                <span className="text-sm text-primary font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                  Read more <ArrowRight className="w-4 h-4" />
                </span>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
