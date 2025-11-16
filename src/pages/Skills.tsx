import { motion } from "framer-motion";
import { Code2, Database, Palette, Wrench } from "lucide-react";
import { Card } from "@/components/ui/card";

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: Code2,
      color: "primary",
      skills: [
        { name: "C", level: 85 },
        { name: "C++", level: 80 },
        { name: "Python", level: 75 },
        { name: "Java", level: 60 },
        { name: "JavaScript", level: 70 },
      ],
    },
    {
      title: "Web Technologies",
      icon: Code2,
      color: "secondary",
      skills: [
        { name: "React", level: 80 },
        { name: "HTML", level: 90 },
        { name: "CSS", level: 85 },
        { name: "Flask", level: 65 },
      ],
    },
    {
      title: "Database & Tools",
      icon: Database,
      color: "accent",
      skills: [
        { name: "MySQL", level: 75 },
        { name: "Salesforce", level: 70 },
        { name: "MS Office", level: 85 },
        { name: "Excel", level: 80 },
      ],
    },
    {
      title: "Design Tools",
      icon: Palette,
      color: "primary",
      skills: [
        { name: "Figma", level: 75 },
        { name: "Canva", level: 85 },
      ],
    },
  ];

  const areasOfInterest = [
    { name: "UI/UX Design", icon: "🎨" },
    { name: "Full Stack Development", icon: "💻" },
    { name: "Database Management", icon: "🗄️" },
    { name: "Graphic Design", icon: "✨" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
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
          <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-4">Skills & Expertise</h1>
          <p className="text-xl text-foreground/70">
            My technical proficiency and areas of expertise
          </p>
        </motion.div>

        {/* Skills Categories */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-8 mb-16"
        >
          {skillCategories.map((category, catIndex) => {
            const Icon = category.icon;
            return (
              <motion.div key={catIndex} variants={itemVariants}>
                <Card className="glass-card p-8 border-primary/20">
                  <div className="flex items-center gap-3 mb-6">
                    <Icon className={`text-${category.color}`} size={32} />
                    <h2 className={`text-2xl font-bold text-${category.color}`}>
                      {category.title}
                    </h2>
                  </div>
                  <div className="space-y-6">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skillIndex}>
                        <div className="flex justify-between mb-2">
                          <span className="text-foreground font-medium">{skill.name}</span>
                          <span className="text-primary font-semibold">{skill.level}%</span>
                        </div>
                        <div className="h-3 bg-muted rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: skillIndex * 0.1 }}
                            className={`h-full bg-gradient-to-r from-primary via-secondary to-accent rounded-full animate-pulse-glow`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Areas of Interest */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-8 justify-center">
            <Wrench className="text-accent" size={32} />
            <h2 className="text-3xl font-bold text-accent">Areas of Interest</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {areasOfInterest.map((area, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -10 }}
                className="glass-card p-8 text-center border-accent/20 hover:border-accent/40 transition-all"
              >
                <div className="text-5xl mb-4">{area.icon}</div>
                <h3 className="text-lg font-semibold text-foreground">{area.name}</h3>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Tools Section */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-primary mb-8 text-center">
            Tools & Technologies
          </h2>
          <Card className="glass-card p-8 border-primary/20">
            <div className="flex flex-wrap gap-4 justify-center">
              {["Google Docs", "MySQL", "Flask", "React", "Figma", "Canva"].map((tool, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="glass-card px-8 py-4 rounded-full border-primary/30 hover:border-primary transition-all"
                >
                  <span className="text-foreground font-medium text-lg">{tool}</span>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.section>
      </div>
    </div>
  );
};

export default Skills;
