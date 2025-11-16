import { motion } from "framer-motion";
import { Calendar, Users, Code, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Projects = () => {
  const projects = [
    {
      title: "Inventory Management System",
      role: "Full Stack Developer",
      duration: "Sep 2024 - Dec 2024",
      teamSize: 3,
      technologies: ["HTML", "MySQL"],
      description:
        "Developed a comprehensive system for efficient project component management with real-time tracking, availability monitoring, and timely return facilitation. The system streamlines inventory operations and provides administrators with powerful tools to manage resources effectively.",
      features: [
        "Real-time component tracking",
        "Availability monitoring",
        "Automated return reminders",
        "Admin dashboard",
        "Report generation",
      ],
      gradient: "from-primary to-secondary",
    },
    {
      title: "Fake News Detection System",
      role: "Full Stack Developer",
      duration: "Sep 2025 - Nov 2025",
      teamSize: 1,
      technologies: ["Python", "Flask", "HTML", "MySQL", "Machine Learning"],
      description:
        "Built a sophisticated web-based system that verifies news authenticity using advanced Machine Learning models. The system analyzes news content and displays immediate verification results with high accuracy, helping users make informed decisions about information credibility.",
      features: [
        "ML-powered news verification",
        "Instant result display",
        "High accuracy detection",
        "User-friendly interface",
        "Historical analysis tracking",
      ],
      gradient: "from-secondary to-accent",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-4">Projects</h1>
          <p className="text-xl text-foreground/70">
            Showcasing my development journey and technical expertise
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-12"
        >
          {projects.map((project, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="glass-card border-primary/20 overflow-hidden group hover:border-primary/40 transition-all">
                <div className={`h-2 bg-gradient-to-r ${project.gradient}`} />
                <div className="p-8">
                  {/* Project Header */}
                  <div className="mb-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h2 className="text-3xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                          {project.title}
                        </h2>
                        <p className="text-primary font-semibold">{project.role}</p>
                      </div>
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 15 }}
                        className="p-3 glass-card rounded-full"
                      >
                        <ExternalLink className="text-primary" size={24} />
                      </motion.div>
                    </div>

                    {/* Project Meta */}
                    <div className="flex flex-wrap gap-4 text-foreground/70">
                      <div className="flex items-center gap-2">
                        <Calendar size={18} />
                        <span>{project.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users size={18} />
                        <span>Team Size: {project.teamSize}</span>
                      </div>
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Code className="text-secondary" size={20} />
                      <h3 className="text-lg font-semibold text-secondary">
                        Technologies Used
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge
                          key={techIndex}
                          variant="outline"
                          className="border-secondary/50 text-secondary hover:bg-secondary/10 px-4 py-1"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-foreground/80 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Features */}
                  <div>
                    <h3 className="text-lg font-semibold text-accent mb-3">
                      Key Features
                    </h3>
                    <ul className="grid md:grid-cols-2 gap-3">
                      {project.features.map((feature, featureIndex) => (
                        <motion.li
                          key={featureIndex}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: featureIndex * 0.1 }}
                          viewport={{ once: true }}
                          className="flex items-center gap-2 text-foreground/70"
                        >
                          <div className="w-2 h-2 rounded-full bg-accent" />
                          {feature}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Coming Soon Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center"
        >
          <Card className="glass-card p-12 border-accent/20">
            <h3 className="text-2xl font-bold gradient-text mb-4">More Projects Coming Soon!</h3>
            <p className="text-foreground/70">
              I'm constantly working on new and exciting projects. Check back later for updates.
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Projects;
