import { motion } from "framer-motion";
import { Star } from "lucide-react";
import avatarSarah from "@/assets/avatar-sarah.jpg";
import avatarTony from "@/assets/avatar-tony.jpg";
import avatarEmily from "@/assets/avatar-emily.jpg";
import avatarMike from "@/assets/avatar-mike.jpg";
import avatarAlex from "@/assets/avatar-alex.jpg";
import avatarJessica from "@/assets/avatar-jessica.jpg";

const testimonials = [
  {
    name: "Sarah M.",
    handle: "@sarah_fitness",
    avatar: avatarSarah,
    content: "I've lost 17 lbs with NutriSnap! It doesn't need to be exact, it's pretty decent and so easy to use.",
    rating: 5,
  },
  {
    name: "Tony R.",
    handle: "@ordinary_tony",
    avatar: avatarTony,
    content: "I'VE BEEN BULKING FOR A YEAR STRAIGHT WITH THIS APP! Best calorie tracker I've ever used 👏",
    rating: 5,
  },
  {
    name: "Emily J.",
    handle: "@emily_health",
    avatar: avatarEmily,
    content: "I love this app! It helps me keep track of my food without overthinking everything. Plus it's so aesthetic 💓",
    rating: 5,
  },
  {
    name: "Mike D.",
    handle: "@mike_gains",
    avatar: avatarMike,
    content: "Started using it yesterday and I'm already giving it 5 stars. The AI photo analysis is incredible!",
    rating: 5,
  },
  {
    name: "Alex K.",
    handle: "@alex_fitness",
    avatar: avatarAlex,
    content: "NutriSnap is literally the best calorie tracker. Fastest and most accurate I've ever used.",
    rating: 5,
  },
  {
    name: "Jessica L.",
    handle: "@jess_wellness",
    avatar: avatarJessica,
    content: "For people that want to control their calories, NutriSnap is THE app for you 🙌🔥",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-gradient-to-b from-background to-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Thousands of users <span className="gradient-text">love us</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join over 1 million users who are achieving their health goals with NutriSnap.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="relative w-12 h-12">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-md"
                  />
                </div>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.handle}</div>
                </div>
              </div>
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-foreground/90">{testimonial.content}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
