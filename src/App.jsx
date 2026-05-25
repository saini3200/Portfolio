import { motion } from 'framer-motion'
import { useState } from 'react'
import emailjs from '@emailjs/browser'
import {
  Mail,
  ExternalLink,
  FileText,
  ArrowRight,
} from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

try {
  emailjs.init('YOUR_EMAILJS_PUBLIC_KEY')
} catch (error) {
  console.warn('EmailJS not configured - please add your public key')
}

function App() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const projects = [
    {
      title: 'Job Tracker App',
      description: 'Full-stack job application tracker with authentication and PostgreSQL database.',
      tech: ['React', 'Tailwind', 'Supabase'],
      liveUrl: 'https://job-tracker-one-zeta.vercel.app/',
      githubUrl: 'https://github.com/saini3200/job-tracker',
    },
    {
      title: 'Portfolio Website',
      description: 'Modern animated portfolio built with React, Framer Motion, and Tailwind CSS.',
      tech: ['React', 'Framer Motion', 'Tailwind'],
      liveUrl: 'https://yourportfolio.com',
      githubUrl: 'https://github.com/saini3200/Portfolio',
    },
    {
      title: 'Chef Claude',
      description: 'A modern recipe idea generator using AI.',
      tech: ['React', 'Grok API', 'llama'],
      liveUrl: 'https://chef-claude-beryl-beta.vercel.app/',
      githubUrl: 'https://github.com/saini3200/chef-claude',
    },
    {
      title: 'Coursera Clone',
      description: 'A clone of the Coursera online learning platform.',
      tech: ['React', 'next.js', 'Tailwind CSS',],
      liveUrl: 'https://coursera-clone-nu.vercel.app/',
      githubUrl: 'https://github.com/saini3200/Coursera-clone',
    },
  ]

  const handleContactSubmit = async (e) => {
    e.preventDefault()
    try {
      await emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formData)
      setSubmitted(true)
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setSubmitted(false), 3000)
    } catch (error) {
      console.error('Email send failed:', error)
      alert('Please configure EmailJS to send emails. Check the browser console for details.')
    }
  }

  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white scroll-smooth">

      {/* NAVBAR */}

      <nav className="fixed top-0 w-full backdrop-blur-lg bg-white/5 border-b border-white/10 z-50">

        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

          <h1 className="text-2xl font-bold tracking-wide">
            Priyanshu
          </h1>

          <div className="flex gap-6 text-sm">

            <a href="#about" className="hover:text-cyan-400 transition scroll-smooth">
              About
            </a>

            <a href="#skills" className="hover:text-cyan-400 transition scroll-smooth">
              Skills
            </a>

            <a href="#projects" className="hover:text-cyan-400 transition scroll-smooth">
              Projects
            </a>

            <a href="#resume" className="hover:text-cyan-400 transition scroll-smooth">
              Resume
            </a>

            <a href="#contact" className="hover:text-cyan-400 transition scroll-smooth">
              Contact
            </a>

          </div>

        </div>

      </nav>

      {/* HERO */}

      <section className="min-h-screen flex items-center justify-center px-6 pt-20">

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center max-w-4xl"
        >

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="mb-6"
          >
            <span className="text-cyan-400 text-sm font-semibold tracking-widest">WELCOME TO MY PORTFOLIO</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-7xl font-black leading-tight"
          >

            Full Stack
            <span className="text-cyan-400"> Developer</span>

          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-8 text-lg text-gray-300 leading-relaxed"
          >

            I build modern full-stack web applications using React, Tailwind CSS, Supabase, and PostgreSQL.
            Passionate about creating responsive designs and scalable solutions.

          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-10 flex justify-center gap-4"
          >

            <a href="#projects" className="bg-cyan-500 hover:bg-cyan-400 text-black px-6 py-3 rounded-xl font-semibold transition inline-flex items-center gap-2">
              View Projects
              <ArrowRight size={18} />
            </a>

            <a href="#contact" className="border border-white/20 hover:border-cyan-400 px-6 py-3 rounded-xl transition inline-flex items-center gap-2">
              Contact Me
              <Mail size={18} />
            </a>

          </motion.div>

        </motion.div>

      </section>

      {/* ABOUT */}

      <section
        id="about"
        className="max-w-5xl mx-auto px-6 py-24"
      >

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <h2 className="text-4xl font-bold mb-8">
            About Me
          </h2>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-lg">

            <p className="text-gray-300 leading-relaxed text-lg">

              I'm a full-stack developer passionate about creating
              responsive and modern web applications. I enjoy building
              clean UI designs and scalable backend systems.

            </p>

          </div>

        </motion.div>

      </section>

      {/* SKILLS */}

      <section
        id="skills"
        className="max-w-5xl mx-auto px-6 py-24"
      >

        <h2 className="text-4xl font-bold mb-10">
          Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

          {
            [
              'HTML',
              'CSS',
              'JavaScript',
              'React',
              'Tailwind',
              'Supabase',
              'Git',
              'Vercel',
            ].map((skill) => (

              <motion.div
                whileHover={{ scale: 1.05 }}
                key={skill}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center backdrop-blur-lg"
              >

                <h3 className="font-semibold text-lg">
                  {skill}
                </h3>

              </motion.div>
            ))
          }

        </div>

      </section>

      {/* PROJECTS */}

      <section
        id="projects"
        className="max-w-6xl mx-auto px-6 py-24"
      >

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <h2 className="text-4xl font-bold mb-4">
            Featured Projects
          </h2>

          <p className="text-gray-400 mb-12">
            A selection of my recent work and side projects
          </p>

        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">

          {
            projects.map((project, index) => (

              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                key={project.title}
                className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-lg hover:border-cyan-400/50 transition"
              >

                <h3 className="text-2xl font-bold mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-300 leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3 mb-8">

                  {
                    project.tech.map((tech) => (

                      <span
                        key={tech}
                        className="bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full text-sm"
                      >
                        {tech}
                      </span>
                    ))
                  }

                </div>

                <div className="flex gap-4">

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-black px-5 py-2 rounded-xl font-semibold transition"
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 border border-white/20 hover:border-cyan-400 px-5 py-2 rounded-xl transition"
                  >
                    <FaGithub size={18} />
                    GitHub
                  </a>

                </div>

              </motion.div>
            ))
          }

        </div>

      </section>

      {/* RESUME */}

      <section
        id="resume"
        className="max-w-5xl mx-auto px-6 py-24"
      >

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <h2 className="text-4xl font-bold mb-8">
            Resume
          </h2>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-lg">

            <div className="mb-8">

              <h3 className="text-2xl font-bold mb-4">Experience</h3>

              <div className="space-y-6">

                <div>
                  <h4 className="font-semibold text-lg">Full Stack Developer</h4>
                  <p className="text-cyan-400 text-sm">Company Name • Jan 2024 - Present</p>
                  <p className="text-gray-300 mt-2">Built responsive web applications using React and Tailwind CSS. Managed PostgreSQL databases and implemented API endpoints.</p>
                </div>

                <div>
                  <h4 className="font-semibold text-lg">Junior Developer</h4>
                  <p className="text-cyan-400 text-sm">Previous Company • Jun 2023 - Dec 2023</p>
                  <p className="text-gray-300 mt-2">Collaborated with the team to develop features and fix bugs. Learned best practices in code organization and version control.</p>
                </div>

              </div>

            </div>

            <div>

              <h3 className="text-2xl font-bold mb-4">Education</h3>

              <div className="space-y-6">

                <div>
                  <h4 className="font-semibold text-lg">Bachelor of Technology in Computer Science</h4>
                  <p className="text-cyan-400 text-sm">Your University • 2023</p>
                  <p className="text-gray-300 mt-2">GPA: 3.8/4.0 • Relevant Coursework: Web Development, Database Systems, Data Structures</p>
                </div>

              </div>

            </div>

            <div className="mt-12 flex justify-center">

              <a
                href="/resume.pdf"
                download
                className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-black px-6 py-3 rounded-xl font-semibold transition"
              >
                <FileText size={20} />
                Download PDF Resume
              </a>

            </div>

          </div>

        </motion.div>

      </section>

      <section
        id="contact"
        className="max-w-4xl mx-auto px-6 py-24"
      >

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <h2 className="text-4xl font-bold mb-4 text-center">
            Get In Touch
          </h2>

          <p className="text-gray-300 mb-12 text-center">

            Have a project in mind? Let’s connect and build something amazing together.

          </p>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-lg">

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <p className="text-cyan-400 text-lg font-semibold">Thank you! I’ll get back to you soon.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-6">

                <div>
                  <label className="block text-sm font-semibold mb-2">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition"
                    placeholder="Your Name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Message</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows="5"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition resize-none"
                    placeholder="Your message here..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-cyan-500 hover:bg-cyan-400 text-black px-6 py-3 rounded-xl font-semibold transition"
                >
                  Send Message
                </button>

              </form>
            )}

          </div>

          <div className="mt-12 flex justify-center gap-6">

            <a
              href="https://github.com/dashboard"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/5 border border-white/10 p-4 rounded-2xl hover:border-cyan-400 transition"
            >
              <FaGithub size={24} />
            </a>

            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/5 border border-white/10 p-4 rounded-2xl hover:border-cyan-400 transition"
            >
              <FaLinkedin size={24} />
            </a>

            <a
              href="mailto:ps6666184@gmail.com"
              className="bg-white/5 border border-white/10 p-4 rounded-2xl hover:border-cyan-400 transition"
            >
              <Mail size={24} />
            </a>

          </div>

        </motion.div>

      </section>

      {/* FOOTER */}

      <footer className="border-t border-white/10 bg-white/5 backdrop-blur-lg">

        <div className="max-w-6xl mx-auto px-6 py-12">

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >

            <p className="text-gray-400 mb-4">
              © 2026 Priyanshu. All rights reserved.
            </p>

            <p className="text-gray-500 text-sm">
              Built with React • Tailwind CSS • Framer Motion • Deployed on Vercel
            </p>

          </motion.div>

        </div>

      </footer>

    </div>
  )
}

export default App