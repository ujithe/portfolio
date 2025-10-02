import { Github, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "Meliza AI",
    description:
      "A chatbot is an AI tool that provides instant answers and support through text or voice.",
    image: "/public/projects/Project1.png",
    tags: ["HTML", "CSS", "Figma"],
    githubUrl: "#",
  },

  {
    id: 2,
    title: "POS System",
    description:
      "A POS system manages sales, payments, and inventory in one platform.",
    image: "/public/projects/Project2.png",
    tags: ["React", "TailwindCSS", "Figma"],
    githubUrl: "#",
  },

  {
    id: 3,
    title: "Dayaz",
    description:
      "A snack website lets users explore and order tasty treats online.",
    image: "/public/projects/Project3.png",
    tags: ["React", "TailwindCSS", "Figma"],
    githubUrl: "#",
  },
];

export const ProjectsSection = () => {
  return (
    <motion.section
      id="projects"
      className="relative py-24 px-4"
      initial={{ opacity: 0, x: -80 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.2 }}>
      <div className="container mx-auto max-w-5xl ">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. each projects were carefully
          crafted with attention to detail, performance and user experience.
        </p>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.2 }}>
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover">
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span className="px-2 py-2 text-xs font-medium rounded-full border bg-secondary text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>

                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300">
                      <Github />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://github.com/ujithe">
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </motion.section>
  );
};
