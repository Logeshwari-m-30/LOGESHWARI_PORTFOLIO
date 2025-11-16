import { motion } from "framer-motion";
import { GraduationCap, Award, Heart, Target } from "lucide-react";
import { Card } from "@/components/ui/card";

const About = () => {
  const education = [
    {
      degree: "B.E - Electronics and Communication Engineering",
      institution: "Bannari Amman Institute of Technology",
      duration: "2022 - 2026",
      cgpa: "7.35 (upto 6th semester)",
    },
    { degree: "HSC", institution: "Higher Secondary", duration: "2022", cgpa: "86%" },
    { degree: "SSLC", institution: "Secondary School", duration: "2020", cgpa: "80%" },
  ];

  const softSkills = [
    "Time Management",
    "Decision Making",
    "Team Work",
    "Problem Solving",
    "Communication",
  ];

  const interests = [
    "UI/UX Design",
    "Full Stack Development",
    "Database Management",
    "Graphic Design",
  ];

  const hobbies = [
    "Travelling",
    "Programming",
    "Walking along field sides",
    "Spending time with family",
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
          <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-4">About Me</h1>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            Self-motivated, passionate, and hardworking undergraduate student
          </p>
        </motion.div>

        {/* Bio Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <Card className="glass-card p-8 border-primary/20">
            <p className="text-lg text-foreground/80 leading-relaxed">
              Pursuing Electronics and Communication Engineering at Bannari Amman Institute of Technology, 
              I am deeply interested in web development, designing, and coding. I enjoy creating visually 
              appealing, problem-solving web applications that make a difference. My goal is to leverage 
              my skills to contribute to organizational growth while continuously advancing myself 
              technically and creatively.
            </p>
          </Card>
        </motion.div>

        {/* Education Section */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap className="text-primary" size={32} />
            <h2 className="text-3xl font-bold text-primary">Education</h2>
          </div>
          <div className="grid gap-6">
            {education.map((edu, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="glass-card p-6 border-primary/20 hover:border-primary/40 transition-all">
                  <h3 className="text-xl font-bold text-foreground mb-2">{edu.degree}</h3>
                  <p className="text-primary mb-1">{edu.institution}</p>
                  <div className="flex justify-between items-center text-foreground/70">
                    <span>{edu.duration}</span>
                    <span className="font-semibold">{edu.cgpa}</span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Skills & Interests Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Soft Skills */}
          <motion.section
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <Award className="text-secondary" size={32} />
              <h2 className="text-3xl font-bold text-secondary">Soft Skills</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {softSkills.map((skill, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  className="glass-card px-6 py-3 rounded-full border-secondary/30 hover:border-secondary transition-all"
                >
                  <span className="text-foreground font-medium">{skill}</span>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Interests */}
          <motion.section
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <Target className="text-accent" size={32} />
              <h2 className="text-3xl font-bold text-accent">Interests</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {interests.map((interest, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  className="glass-card px-6 py-3 rounded-full border-accent/30 hover:border-accent transition-all"
                >
                  <span className="text-foreground font-medium">{interest}</span>
                </motion.div>
              ))}
            </div>
          </motion.section>
        </div>

        {/* Hobbies */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-6">
            <Heart className="text-primary" size={32} />
            <h2 className="text-3xl font-bold text-primary">Hobbies</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {hobbies.map((hobby, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-card p-6 text-center border-primary/20 hover:border-primary/40 transition-all"
              >
                <p className="text-foreground font-medium">{hobby}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default About;
