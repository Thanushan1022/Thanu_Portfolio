import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence} from 'framer-motion';
import { FaGithub, FaHeart } from 'react-icons/fa';
import bloodDonationImg from '../assets/Blood.jpg';
import freshConImg from '../assets/hero.png';
import coin  from '../assets/CoinCave.png'
import clothes  from '../assets/clothes.jpg'
import portfolio from '../assets/Myprofile.jpg'

// Placeholder images



interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  github: string;
  technologies: string[];
  featured: boolean;
}

const Projects: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  

  const projects: Project[] = [
    {
      id: '1',
      title: 'Advanced Blood Donation System',
      description: 'A comprehensive MERN stack application for managing blood donations and requests. Features include donor registration, blood inventory management, real-time blood request tracking, and automated matching system for blood types.',
      image: bloodDonationImg,
      github: 'https://github.com/Thanushan1022/Advanced-Blood-Donation-System',
      technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
      featured: true,
    },
    {
      id: '2',
      title: 'FreshCoN (Online Grocery Store)',
      description: 'A full-featured online grocery ordering system built with Java and MySQL. Features include product management, shopping cart, order processing, delivery tracking, and an admin dashboard for inventory management.',
      image: freshConImg,
      github: 'https://github.com/Thanushan1022/Online-Grocery-Ordering-System',
      technologies: ['Java', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
      featured: true,
    },
     {
      id: '3',
      title: 'Financial Tracker App',
      description:         'A comprehensive financial management Android application that helps users track expenses, manage budgets, and visualize spending patterns. Features include expense categorization, budget planning, and financial reports.',
      image: coin,
      github: 'https://github.com/Thanushan1022/PersonalFinanceTrackerApp',
      technologies: ['kotlin'],
      featured: true,
    },
    
    {
      id: '4',
      title: 'Online Laundry Service',
      description: 'This is a full-featured Online Laundry Service web application developed using PHP, MySQL, HTML, CSS, and JavaScript. It allows customers to schedule laundry services online, track their orders, and manage their profiles, while administrators can manage orders, customers, services, and payments',
      image: clothes,
      github: 'https://github.com/Thanushan1022/Online-laundry-service',
      technologies: ['html','css','javascript','php','mysql'],
      featured: true,
    },
     {
      id: '5',
      title: 'Portfolio website',
      description: 'A sleek React portfolio showcasing my Full Stack Developer skills. Features a dynamic loading screen with 3D animations, particle effects, and a progress tracker, built with React, Framer Motion, and Tailwind CSS. Explore my work for engaging, modern web experiences',
      image: portfolio,
      github: 'https://github.com/Thanushan1022/React_Portfolio',
      technologies: ['React.js','note.js','thailwindcss','Framer Motion'],
      featured: true,
    },
   

  ];

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  

  return (
    <section id='projects' className="section-spacing relative bg-gray-900">
      <div className="max-w-7xl mx-auto">

        <div className="absolute inset-0 bg-gradient-to-r from-teal-400 via-blue-500 to-purple-600 rounded-3xl blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h1 className="heading bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            My projects
          </h1>
          <p className="subheading max-w-3xl mx-auto text-gray-300">
            Check out some of my works.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-primary-light rounded-2xl overflow-hidden animate-pulse shadow-lg">
                  <div className="h-64 bg-primary" />
                  <div className="p-6">
                    <div className="h-6 bg-primary rounded mb-3" />
                    <div className="h-4 bg-primary rounded mb-2" />
                    <div className="h-4 bg-primary rounded w-3/4" />
                  </div>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="projects"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {projects.map((project) => (
                <motion.div
                  key={project.id}
                  variants={cardVariants}
                  className="group relative"
                >
                  <div className="bg-primary-light rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 h-full flex flex-col border border-white/10">
                    <div className="relative overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-90 transition-opacity duration-300" />
                      {project.featured && (
                        <div className="absolute top-4 left-4">
                          <span className="bg-secondary text-primary px-3 py-1 rounded-full text-xs font-semibold flex items-center shadow-md">
                            <FaHeart size={12} className="mr-2" />
                            Featured
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="text-xl md:text-2xl font-bold text-light group-hover:text-secondary transition-colors duration-300 mb-3">
                        {project.title}
                      </h3>
                      <p className="text-tertiary text-sm md:text-base leading-relaxed mb-4 flex-1">
                        {project.description}
                      </p>
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center justify-center bg-secondary text-primary px-4 py-2 rounded-lg hover:bg-secondary-dark transition-colors duration-300 mb-4 font-semibold text-sm"
                      >
                        <FaGithub size={16} className="mr-2" />
                        View on GitHub
                      </motion.a>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, index) => (
                          <span
                            key={index}
                            className="bg-white/10 text-tertiary px-3 py-1 rounded-full text-xs border border-white/20 hover:bg-white/20 transition-colors duration-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {!isLoading && projects.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-light mb-2">No projects found</h3>
            <p className="text-tertiary">No projects are currently available.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Projects;