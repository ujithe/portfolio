import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/util";

const skills = [
  // frontend
  { name: "HTML/CSS", level: "90", category: "frontend" },
  { name: "Tailwind CSS", level: "85", category: "frontend" },
  { name: "React", level: "85", category: "frontend" },
  { name: "Javascript", level: "80", category: "frontend" },

  // designing
  { name: "Figma", level: "85", category: "designing" },
  { name: "Adobe XD", level: "85", category: "designing" },
  { name: "Adobe Photoshop", level: "95", category: "designing" },
  { name: "Adobe Illustrator", level: "95", category: "designing" },

  // tools
  { name: "Git/GitHub", level: "85", category: "tools" },
  { name: "Adobe", level: "90", category: "tools" },
  { name: "FIgma", level: "85", category: "tools" },
  { name: "VS Code", level: "80", category: "tools" },
];

const categories = ["all", "frontend", "designing", "tools"];

export const SkillsSection = () => {
  const [activeCategory, setActivecategory] = useState("all");
  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );
  return (
    <motion.section
      id="skills"
      className="relative py-24 px-4 bg-secondary/30"
      initial={{ opacity: 0, x: -80 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.2 }}>
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary">Skills</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActivecategory(category)}
              className={cn(
                "px-5 py-2 rounded-full transition-colors duration-300 capitalize",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bg-secondary"
              )}>
              {category}
            </button>
          ))}
        </div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.2 }}>
          {filteredSkills.map((skill, key) => (
            <div
              key={key}
              className="bg-card p-6 rounded-lg shadow-xs card-hover">
              <div className="text-left mb-4">
                <h3 className="font-semibold text-lg">{skill.name}</h3>
              </div>
              <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]"
                  style={{ width: skill.level + "%" }}
                />
              </div>
              <div className="text-right mt-1">
                <span className="text-sm text-muted-foreground">
                  {skill.level}%
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};
