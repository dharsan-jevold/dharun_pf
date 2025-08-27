import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import {
  FaPhone,
  FaEnvelope,
  FaLinkedin,
  FaInstagram,
  FaPython,
  FaJava,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaExpand,
} from 'react-icons/fa';
import {
  SiTailwindcss,
  SiMysql,
  SiC,
} from 'react-icons/si';
import './index.css';

// ----- Types -----
type Tab = 'Projects' | 'Certifications' | 'Tech Stack';

interface Project {
  title: string;
  images: string[];
}

interface Certification {
  image: string;
  name: string;
}

const App = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [showLoader, setShowLoader] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>('Projects');

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImages, setLightboxImages] = useState<string[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const sectionRefs = useRef<Record<string, HTMLElement | null>>({
    home: null,
    about: null,
    portfolio: null,
    contact: null,
  });

  const sections = ['home', 'about', 'portfolio', 'contact'] as const;
  const tabs: Tab[] = ['Projects', 'Certifications', 'Tech Stack'];

  useEffect(() => {
    const timer = setTimeout(() => setShowLoader(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Lock scroll when lightbox is open
  useEffect(() => {
    if (lightboxOpen) {
      const original = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = original;
      };
    }
  }, [lightboxOpen]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, lightboxIndex, lightboxImages.length]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Lightbox helpers
  const openLightbox = (imgs: string[], start = 0) => {
    setLightboxImages(imgs);
    setLightboxIndex(start);
    setLightboxOpen(true);
  };

  const handlePrev = () => {
    setLightboxIndex((i) =>
      lightboxImages.length ? (i - 1 + lightboxImages.length) % lightboxImages.length : 0
    );
  };
  const handleNext = () => {
    setLightboxIndex((i) =>
      lightboxImages.length ? (i + 1) % lightboxImages.length : 0
    );
  };

  // ----- Data -----
  const projects: Project[] = [
    { title: 'SMART IRRIGATION', images: ['/SI1.JPG', '/SI2.JPG', '/SI3.JPG'] },
    { title: 'DATA REDUNDANCY', images: ['/DR1.JPG', '/DR2.JPG', '/DR3.JPG'] },
    { title: 'SUN TRACKING', images: ['/ST1.JPG', '/ST2.JPG', '/ST3.JPG', '/ST4.JPG'] },
    { title: 'STUDENT ATTENDANCE', images: ['/SA1.JPG'] },
    { title: 'FACE DETECTION', images: ['/SA2.JPG', '/SA3.JPG'] },
  ];

  const certifications: Certification[] = [
    { image: '/aws_cpe.jpg', name: 'AWS Cloud Practitioner Essentials' },
    { image: '/aws_foundation.jpg', name: 'AWS Foundation' },
    { image: '/coe.jpg', name: 'Chatgpt For Everyone' },
    { image: '/gswca.jpg', name: 'Getting Started With Cloud Acquition' },
    { image: '/ideafest.jpg', name: 'Ideafest' },
    { image: '/iot_dt.jpg', name: 'IOT & Digital Transformation' },
    { image: '/jrcloud.jpg', name: 'Job Roles in the Cloud' },
    { image: '/thoc.jpg', name: 'The Hour Of Code' },
  ];

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="bg-light text-black dark:bg-dark dark:text-textDark font-inter transition-colors duration-300 min-h-screen">

        {/* Loader */}
        <AnimatePresence>
          {showLoader && (
            <motion.div
              className="fixed inset-0 flex items-center justify-center bg-dark text-white z-50"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <motion.h1
                className="text-4xl font-bold text-primary"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1.1, opacity: 1 }}
                transition={{ duration: 0.7 }}
              >
                Welcome to Dharun’s Portfolio
              </motion.h1>
            </motion.div>
          )}
        </AnimatePresence>

        {!showLoader && (
          <>
            {/* Bottom Navbar */}
            <nav
              className={`fixed bottom-4 left-1/2 transform -translate-x-1/2 
              px-6 py-2 flex gap-6 items-center shadow-lg z-50 rounded-full 
              backdrop-blur-md transition-colors duration-300
              ${darkMode
                ? 'bg-slate-800/90 text-white border border-slate-600'
                : 'bg-slate-200 text-black border border-slate-300'
              }`}
            >
              {sections.map((sec) => (
                <button
                  key={sec}
                  onClick={() => scrollTo(sec)}
                  className={`text-sm capitalize font-medium transition 
                    ${darkMode
                      ? 'text-white hover:text-secondary'
                      : 'text-black hover:text-accent'
                    }`}
                >
                  {sec}
                </button>
              ))}

              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`ml-2 px-3 py-1 rounded-full text-xs font-semibold transition border 
                  ${darkMode
                    ? 'text-white border-slate-400 hover:bg-primary hover:text-white'
                    : 'text-black border-borderLight hover:bg-primary hover:text-white'
                  }`}
              >
                {darkMode ? 'Light' : 'Dark'}
              </button>
            </nav>

            {/* Main Content */}
            <main className="pt-20 space-y-24">

              {/* HOME */}
              <section
                id="home"
                ref={(el) => { sectionRefs.current.home = el; }}
                className="relative overflow-hidden min-h-[90vh] flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-20 gap-12 pt-10"
              >
                <div className="absolute top-[-120px] left-[-80px] w-[420px] h-[420px] bg-blue-200 dark:bg-blue-900 rounded-full opacity-20 blur-3xl" />
                <div className="absolute bottom-[-150px] right-[-100px] w-[300px] h-[300px] bg-blue-100 dark:bg-blue-800 rounded-full opacity-20 blur-2xl" />

                {/* Text */}
                <motion.div
                  className="relative z-10 md:w-1/2 space-y-6"
                  initial={{ x: -60, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8 }}
                >
                  <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-black dark:text-white">
                    Hey, I’m <span className="text-primary dark:text-secondary">Dharun Kumar</span>
                  </h1>
                  <p className="text-md md:text-lg text-black dark:text-textDark">
                    A passionate developer building clean, efficient, and user-centric full-stack solutions with Python, React & MySQL.
                  </p>
                  <div className="pt-4 flex gap-4 flex-wrap">
                    <button
                      onClick={() => scrollTo('portfolio')}
                      className="px-6 py-3 rounded-full bg-primary hover:bg-secondary text-white font-semibold shadow transition"
                    >
                      View My Work
                    </button>
                    {['Full Stack', 'TailwindCSS', 'MySQL', 'UI/UX'].map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-sm rounded-full bg-blue-100 dark:bg-blue-800 text-black dark:text-white"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>

                {/* Image (rectangular) */}
                <motion.div
                  className="relative z-10 md:w-1/2 flex justify-center"
                  initial={{ x: 60, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8 }}
                >
                  <motion.img
                    src="/home.jpg"
                    alt="Dharun"
                    className="w-150 h-85 object-cover rounded-2xl shadow-xl border-4 border-white dark:border-blue-400 hover:scale-105 transition duration-300"
                    whileHover={{ rotate: 1 }}
                  />
                </motion.div>
              </section>

              {/* ABOUT */}
              <section
                id="about"
                ref={(el) => { sectionRefs.current.about = el; }}
                className="px-6 md:px-20 grid md:grid-cols-2 gap-12 items-center"
              >
                <div className="relative">
                  <img
                    src="/profile.jpg"
                    alt="Dharun About"
                    className="rounded-3xl shadow-lg w-full max-w-md mx-auto hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="space-y-4">
                  <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-primary">
                    Who am I?
                  </h2>
                  <p className="text-black dark:text-textDark text-lg">
                    I’m  <strong>Dharun Kumar</strong>, a curious and creative developer who loves blending problem-solving with innovation. My core stack includes <strong>Python</strong>,<strong>React</strong>, and <strong>MYSQL</strong>, where I specialize in building scalable backends, intuitive frontends, and efficient database systems. With a solid understanding of computer architecture, I approach development from the ground up — optimizing performance, managing resources effectively, and designing systems that balance speed, efficiency, and reliability. I enjoy transforming complex ideas into elegant, real-world solutions through clean and maintainable code. For me, coding is not just about building applications but about creating impactful, user-centric experiences powered by strong fundamentals.
                  </p>
                </div>
              </section>

              {/* PORTFOLIO */}
              <section
                id="portfolio"
                ref={(el) => { sectionRefs.current.portfolio = el; }}
                className="px-6 md:px-20 py-10 space-y-10"
              >
                <h2 className="text-3xl font-bold text-center text-black dark:text-primary">
                  Portfolio
                </h2>

                {/* Tabs */}
                <div className="flex justify-center gap-4 flex-wrap pt-2">
                  {tabs.map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-5 py-2.5 rounded-full text-sm md:text-base font-semibold transition-all duration-300 border 
                        ${activeTab === tab
                          ? 'bg-primary text-white border-primary'
                          : 'bg-blue-50 dark:bg-blue-900 text-black dark:text-white border border-blue-300 dark:border-blue-700 hover:bg-blue-100 dark:hover:bg-blue-700'
                        }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                <div className="mt-6">
                  <AnimatePresence mode="wait">
                    {activeTab === 'Projects' && (
                      <motion.div
                        key="projects"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.45 }}
                        className="grid md:grid-cols-3 gap-6"
                      >
                        {projects.map((proj) => (
                          <div
                            key={proj.title}
                            className="group relative bg-white dark:bg-glass border border-blue-200 dark:border-blue-500 p-5 rounded-2xl shadow-md transition hover:shadow-xl"
                          >
                            <h4 className="text-lg font-semibold text-black dark:text-textDark mb-4 text-center tracking-wide">
                              {proj.title}
                            </h4>

                            {/* Image grid */}
                            <div className="grid grid-cols-2 gap-3">
                              {proj.images.map((img, idx) => (
                                <button
                                  key={img}
                                  onClick={() => openLightbox(proj.images, idx)}
                                  className="relative block rounded-xl overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary"
                                  aria-label={`Open ${proj.title} image ${idx + 1}`}
                                >
                                  <img
                                    src={img}
                                    alt={`${proj.title} ${idx + 1}`}
                                    className="w-full h-28 object-cover rounded-xl transition-transform duration-300 group-hover:brightness-95 hover:scale-105"
                                  />
                                  <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity grid place-items-center bg-black/30">
                                    <FaExpand className="text-white" />
                                  </span>
                                </button>
                              ))}
                            </div>

                            {/* Subtle card accent */}
                            <div className="pointer-events-none absolute -z-10 inset-0 rounded-2xl blur-xl opacity-0 group-hover:opacity-70 transition bg-gradient-to-tr from-blue-200/40 to-transparent dark:from-blue-500/10" />
                          </div>
                        ))}
                      </motion.div>
                    )}

                    {activeTab === 'Certifications' && (
                      <motion.div
                        key="certifications"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.45 }}
                        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6"
                      >
                        {certifications.map((cert) => (
                          <button
                            key={cert.name}
                            onClick={() => openLightbox([cert.image], 0)}
                            className="group bg-white dark:bg-glass border border-blue-200 dark:border-blue-500 rounded-2xl shadow-md overflow-hidden transition hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-primary"
                            aria-label={`Open certification ${cert.name}`}
                          >
                            <div className="relative">
                              <img
                                src={cert.image}
                                alt={cert.name}
                                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                              />
                              <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity grid place-items-center bg-black/30">
                                <FaExpand className="text-white" />
                              </span>
                            </div>
                          </button>
                        ))}
                      </motion.div>
                    )}

                    {activeTab === 'Tech Stack' && (
                      <motion.div
                        key="techstack"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.45 }}
                        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6"
                      >
                        {[
                          { icon: <FaReact className="text-cyan-500" />, label: 'React' },
                          { icon: <SiTailwindcss className="text-sky-400" />, label: 'TailwindCSS' },
                          { icon: <FaPython className="text-yellow-500" />, label: 'Python' },
                          { icon: <SiMysql className="text-blue-700" />, label: 'MySQL' },
                          { icon: <FaNodeJs className="text-green-600" />, label: 'Node.js' },
                          { icon: <FaHtml5 className="text-orange-500" />, label: 'HTML5' },
                          { icon: <FaCss3Alt className="text-blue-500" />, label: 'CSS3' },
                          { icon: <FaJava className="text-amber-700" />, label: 'JAVA' },
                          { icon: <SiC className="text-red-500" />, label: 'C' },
                        ].map((tech, i) => (
                          <div
                            key={i}
                            className="flex flex-col items-center justify-center gap-2 p-4 rounded-lg bg-blue-50 dark:bg-blue-900 text-black dark:text-white shadow-md hover:scale-105 transition"
                          >
                            <div className="text-3xl">{tech.icon}</div>
                            <div className="text-sm font-medium">{tech.label}</div>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </section>

              {/* CONTACT SECTION */}
              <section
                id="contact"
                ref={(el) => { sectionRefs.current.contact = el; }}
                className="min-h-screen px-6 md:px-20 grid md:grid-cols-2 gap-16 items-center"
              >
                {/* Contact Info */}
                <div className="space-y-6">
                  <h2 className="text-4xl font-bold text-black dark:text-primary">Let’s Connect</h2>
                  <p className="text-black dark:text-textDark text-lg">
                    Reach out for a project, collaboration, or a friendly chess match. I'm always open to new ideas and challenges.
                  </p>
                  <div className="space-y-4 text-sm text-black dark:text-textDark">
                    <div className="flex items-center gap-3">
                      <FaPhone className="text-primary" /> +91 77084 96869
                    </div>
                    <div className="flex items-center gap-3">
                      <FaEnvelope className="text-primary" /> dharunkumark23it@psnacet.edu.in
                    </div>
                    <div className="flex items-center gap-3">
                      <FaLinkedin className="text-primary" />
                      <a
                        href="https://www.linkedin.com/in/dharun-kumar-k/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline hover:text-blue-700 dark:hover:text-blue-300"
                      >
                        linkedin.com/in/dharun
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <FaInstagram className="text-primary" />
                      <a
                        href="https://www.instagram.com/dhxrun33/?utm_source=ig_web_button_share_sheet"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline hover:text-blue-700 dark:hover:text-blue-300"
                      >
                        @dhxrun33
                      </a>
                    </div>
                  </div>
                </div>

                {/* Contact Form */}
                <form
                  action="https://formsubmit.co/dharunkumark23it@psnacet.edu.in"
                  method="POST"
                  className="bg-white dark:bg-glass p-8 rounded-2xl shadow-xl space-y-6 border border-blue-300 dark:border-blue-700 backdrop-blur-md"
                >
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="hidden" name="_next" value="thankyou.html" />

                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-sm text-black dark:text-white">Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      className="px-4 py-2 rounded-md border bg-white dark:bg-dark text-black dark:text-white border-blue-300 dark:border-blue-600"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-sm text-black dark:text-white">Email</label>
                    <input
                      type="email"
                      name="email"
                      required
                      className="px-4 py-2 rounded-md border bg-white dark:bg-dark text-black dark:text-white border-blue-300 dark:border-blue-600"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-sm text-black dark:text-white">Message</label>
                    <textarea
                      name="message"
                      rows={4}
                      required
                      className="px-4 py-2 rounded-md border bg-white dark:bg-dark text-black dark:text-white border-blue-300 dark:border-blue-600 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-primary hover:bg-secondary text-white font-medium py-3 rounded-lg shadow-md transition"
                  >
                    Send Message
                  </button>
                </form>
              </section>
            </main>

            {/* LIGHTBOX / MODAL */}
            <AnimatePresence>
              {lightboxOpen && (
                <motion.div
                  className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  aria-modal="true"
                  role="dialog"
                >
                  {/* Backdrop click closes */}
                  <button
                    aria-label="Close lightbox"
                    className="absolute inset-0 w-full h-full cursor-zoom-out"
                    onClick={() => setLightboxOpen(false)}
                  />

                  {/* Image container */}
                  <motion.div
                    className="relative z-[101] max-w-[90vw] max-h-[85vh] rounded-xl overflow-hidden"
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.98, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  >
                    <img
                      src={lightboxImages[lightboxIndex]}
                      alt={`Preview ${lightboxIndex + 1}`}
                      className="max-w-[90vw] max-h-[85vh] object-contain"
                    />

                    {/* Close button */}
                    <button
                      onClick={() => setLightboxOpen(false)}
                      aria-label="Close"
                      className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white hover:bg-black/80"
                    >
                      <FaTimes />
                    </button>

                    {/* Left / Right Arrows */}
                    {lightboxImages.length > 1 && (
                      <>
                        <button
                          onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                          aria-label="Previous image"
                          className="absolute left-2 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 text-white hover:bg-black/80"
                        >
                          <FaChevronLeft />
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); handleNext(); }}
                          aria-label="Next image"
                          className="absolute right-2 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 text-white hover:bg-black/80"
                        >
                          <FaChevronRight />
                        </button>

                        {/* Image counter */}
                        <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-black/60 text-white text-sm">
                          {lightboxIndex + 1} / {lightboxImages.length}
                        </div>
                      </>
                    )}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </div>
    </div>
  );
};

export default App;
