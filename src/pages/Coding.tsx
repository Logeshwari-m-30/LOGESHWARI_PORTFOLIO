import { motion } from "framer-motion";
import { Code, Trophy, Award, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Coding = () => {
  const platforms = [
    {
      name: "LeetCode",
      icon: "💻",
      color: "primary",
      url: "#",
      stats: "Coming Soon",
    },
    {
      name: "HackerRank",
      icon: "🏆",
      color: "secondary",
      url: "#",
      stats: "Coming Soon",
    },
    {
      name: "GeeksforGeeks",
      icon: "🎯",
      color: "accent",
      url: "#",
      stats: "Coming Soon",
    },
    {
      name: "CodeChef",
      icon: "👨‍🍳",
      color: "primary",
      url: "#",
      stats: "Coming Soon",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.5,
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
          <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-4">
            Coding Profiles
          </h1>
          <p className="text-xl text-foreground/70">
            My journey in competitive programming and problem solving
          </p>
        </motion.div>

        {/* Platforms Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8 mb-16"
        >
          {platforms.map((platform, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="glass-card p-8 border-primary/20 hover:border-primary/40 transition-all group">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="text-6xl">{platform.icon}</div>
                    <div>
                      <h2 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                        {platform.name}
                      </h2>
                      <p className="text-foreground/60">{platform.stats}</p>
                    </div>
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 15 }}
                    className="p-2 glass-card rounded-full"
                  >
                    <ExternalLink className="text-primary" size={20} />
                  </motion.div>
                </div>
                <Button
                  variant="outline"
                  className="w-full border-primary/50 hover:bg-primary/10"
                  asChild
                >
                  <a href={platform.url} target="_blank" rel="noopener noreferrer">
                    Visit Profile
                  </a>
                </Button>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Skills Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mb-16"
        >
          <Card className="glass-card p-12 border-secondary/20">
            <div className="flex items-center justify-center gap-3 mb-8">
              <Code className="text-secondary" size={40} />
              <h2 className="text-3xl font-bold text-secondary">Programming Skills</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <Trophy className="text-primary mx-auto mb-4" size={48} />
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Problem Solving
                </h3>
                <p className="text-foreground/70">
                  Strong analytical and algorithmic thinking
                </p>
              </div>
              <div>
                <Award className="text-accent mx-auto mb-4" size={48} />
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Data Structures
                </h3>
                <p className="text-foreground/70">
                  Proficient in arrays, trees, graphs, and more
                </p>
              </div>
              <div>
                <Code className="text-secondary mx-auto mb-4" size={48} />
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Multiple Languages
                </h3>
                <p className="text-foreground/70">
                  C, C++, Python, Java, and JavaScript
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Practice Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center"
        >
          <Card className="glass-card p-12 border-accent/20">
            <h3 className="text-2xl font-bold gradient-text mb-4">
              Continuously Improving
            </h3>
            <p className="text-foreground/70 max-w-2xl mx-auto">
              I'm actively practicing and solving problems across multiple platforms to enhance my
              problem-solving skills and algorithmic thinking. Check back soon for updated statistics
              and achievements!
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Coding;
