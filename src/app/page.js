"use client"
import { useState } from "react"

export default function Home() {
  const [activeProject, setActiveProject] = useState(null)

  const projectsData = [
    {
      id: "x3d",
      title: "Logit-based Knowledge Distillation for Video Violence Detection",
      category: "AI Thesis Project (2026)",
      tech: "PyTorch & X3D Models",
      image: "/proyek1.png",
      extraImages: ["/x3d_koreksi1.png", "/x3d_koreksi2.png"],
      shortDesc: "Engineered a high-efficiency video violence detection system using knowledge distillation, transferring analytical power from a heavy X3D-L teacher to a lightweight X3D-XS student model.",
      overview: "Tackled the critical trade-off between model accuracy and computational weight in real-time surveillance by distilling a heavy neural network into a highly efficient lightweight architecture.",
      highlights: [
        "Aggregated and processed a massive dataset of 6,100 pre-annotated videos across 7 distinct categories.",
        "Executed Logit-based Knowledge Distillation (X3D-L to X3D-XS) to optimize performance and resource efficiency.",
        "Solved extreme hyperparameter tuning challenges, identifying the optimal universal configuration (Temp 2, Alpha 0.5).",
        "Achieved a highly consistent accuracy of 98% to 99%.",
        "Empirically proved the model's robustness by successfully correcting false predictions made by the heavy teacher model."
      ]
    },
    {
      id: "yolo",
      title: "Automated Palm Tree Counting from Geospatial Imagery",
      category: "Internship Project (2024)",
      tech: "YOLOv9 & Flask API",
      image: "/proyek2.png",
      extraImages: ["/yolo_training_graph.png", "/yolo_metrics.png"],
      shortDesc: "Engineered a robust YOLOv9 computer vision model and an asynchronous Flask API to automate palm tree counting from high-density satellite imagery, achieving 98.7% mAP.",
      overview: "Architected an end-to-end automated geospatial counting system for PT Ekosistem Geospasial Mandiri to replace manual counting efforts and maximize operational efficiency.",
      highlights: [
        "Manually annotated 1,086 high-resolution satellite images, containing 150-250 densely packed palm trees each.",
        "Engineered a 4-patch image slicing pipeline to overcome the challenge of overlapping canopies and immature trees.",
        "Trained a robust YOLOv9 model achieving an outstanding 98.7% mAP@50, 95.3% Precision, and 97.8% Recall.",
        "Developed a production-ready asynchronous API using Flask to handle image processing queues.",
        "Output spatial data in GeoJSON format for seamless GIS web integration by the engineering team."
      ]
    },
    {
      id: "drone",
      title: "Tactical Drone as a Wingman and Surveillance System",
      category: "Hardware & IoT (2025)",
      tech: "Pixhawk & Mission Planner",
      image: "/proyek3.png",
      shortDesc: "Collaborated in a four-person engineering team as a Drone Officer to assemble a tactical surveillance UAV, resolving critical flight instability and network latency.",
      overview: "Integrated the physical hardware and communication protocols of a tactical unmanned aerial vehicle designed for overhead area mapping and enemy detection.",
      highlights: [
        "Collaborated within a 4-person engineering team, taking the lead role as the primary Drone Officer.",
        "Integrated a Pixhawk microcontroller, GPS module, and an FPV camera system navigated via a TX12 remote.",
        "Diagnosed severe Wi-Fi connectivity drops and migrated the protocol to a highly stable Radio Telemetry system.",
        "Established a reliable connection to the Mission Planner Ground Control Station.",
        "Resolved critical flight instability by calculating and redistributing physical counterweights on the drone frame."
      ]
    },
    {
      id: "web",
      title: "GMI Bahtera Integrated Information System",
      category: "Community Service (2025)",
      tech: "Next.js 14 & Tailwind CSS",
      image: "/proyek4.png",
      link: "https://gmi-bahtera-bandung-timur.vercel.app/",
      shortDesc: "Led the end-to-end development and UI/UX design of a human-centered web platform to digitalize community services, utilizing Next.js App Router and Tailwind CSS.",
      overview: "Modernized a local community organization's workflow by building an inclusive, highly accessible digital service platform from scratch.",
      highlights: [
        "Served as the Lead Developer and UI/UX Designer for the 2025 Student Creativity Program (PKM-PM).",
        "Utilized a Human-Centered Design approach to ensure the platform is intuitive for diverse age demographics.",
        "Built a responsive architecture using Next.js 14 App Router, Tailwind CSS, and DaisyUI.",
        "Developed key features including real-time worship scheduling with Google Maps and a direct WhatsApp Prayer Corner.",
        "Deployed the application via Vercel with automated CI/CD and implemented robust content security measures."
      ]
    }
  ]

  return (
    <main 
      className="bg-zinc-950 text-zinc-300 font-sans antialiased min-h-screen selection:bg-indigo-500 selection:text-white relative z-0 overflow-hidden select-none"
      onContextMenu={(e) => e.preventDefault()}
    >
      
      <style dangerouslySetInnerHTML={{__html: "html { scroll-behavior: smooth; }"}} />

      {/* Efek Bumbu Manis (Glowing Orbs melayang) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] animate-[pulse_8s_ease-in-out_infinite]"></div>
        <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-violet-600/20 rounded-full blur-[100px] animate-[pulse_10s_ease-in-out_infinite_reverse]"></div>
      </div>

      {/* Navigasi Kaca Mewah */}
      <nav className="fixed top-0 w-full z-40 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#hero" className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-500 tracking-widest hover:opacity-80 active:scale-95 transition-all cursor-pointer">BERIL.</a>
          <div className="hidden lg:flex gap-8 text-sm font-bold text-zinc-400">
            <a href="#hero" className="hover:text-indigo-400 hover:-translate-y-0.5 active:scale-95 transition-all">Home</a>
            <a href="#awards" className="hover:text-indigo-400 hover:-translate-y-0.5 active:scale-95 transition-all">Awards</a>
            <a href="#projects" className="hover:text-indigo-400 hover:-translate-y-0.5 active:scale-95 transition-all">Projects</a>
            <a href="#organizations" className="hover:text-indigo-400 hover:-translate-y-0.5 active:scale-95 transition-all">Leadership</a>
            <a href="#skills" className="hover:text-indigo-400 hover:-translate-y-0.5 active:scale-95 transition-all">Skills</a>
          </div>
          <a href="#contact" className="bg-indigo-600/10 text-indigo-400 border border-indigo-500/30 px-6 py-2 rounded-full text-sm font-bold hover:bg-indigo-600 hover:text-white active:scale-95 transition-all duration-300">
            Hire Me
          </a>
        </div>
      </nav>

      {/* Bagian Hero dan Profil */}
      <section id="hero" className="relative pt-40 pb-20 px-6 max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-16">
        <div className="w-full md:w-3/5 space-y-8 relative z-10">
          <div className="inline-block px-5 py-2 rounded-full bg-zinc-900 border border-zinc-700 text-indigo-400 font-bold tracking-wide text-sm mb-4 shadow-sm animate-pulse">
            AI & Software Engineer
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight">
            Hi, I am <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-500">Beril Berekhya</span>
          </h1>
          <p className="text-xl text-zinc-400 leading-relaxed max-w-2xl font-medium">
            Graduated Informatics in 3.3 years. I bridge advanced Artificial Intelligence with robust software engineering to build scalable, creative, and highly impactful solutions.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <a href="#projects" className="bg-gradient-to-r from-indigo-500 to-violet-600 text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 hover:-translate-y-1 active:scale-95 transition-all duration-300">
              Explore Portfolio
            </a>
            <a href="#contact" className="bg-zinc-900 border border-zinc-700 hover:border-indigo-500 hover:text-indigo-400 text-zinc-300 px-8 py-4 rounded-xl font-bold active:scale-95 transition-all duration-300">
              Contact Me
            </a>
          </div>
        </div>

        <div className="w-full md:w-2/5 flex justify-center group relative z-10">
          <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full p-2 bg-gradient-to-b from-indigo-500 to-zinc-900 shadow-[0_0_50px_-15px_rgba(99,102,241,0.3)] group-hover:shadow-[0_0_80px_-10px_rgba(139,92,246,0.5)] transition-all duration-700">
            <div className="w-full h-full rounded-full overflow-hidden bg-zinc-800 flex items-center justify-center">
              <img src="/profil.png" alt="Beril Berekhya" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            </div>
          </div>
        </div>
      </section>

      {/* Bagian Kejuaraan */}
      <section id="awards" className="py-24 px-6 max-w-7xl mx-auto border-t border-zinc-900 relative z-10">
        <h2 className="text-4xl font-black text-white mb-16 text-center tracking-wide">Hall of Fame</h2>
        
        <div className="bg-zinc-900/40 border border-zinc-800 p-8 rounded-3xl mb-12 hover:border-indigo-500/50 transition-all text-center">
          <h3 className="text-3xl font-extrabold text-white mb-2">Institut Teknologi Nasional</h3>
          <span className="text-indigo-400 font-black text-2xl tracking-widest block mb-4">3.92 GPA</span>
          <p className="text-zinc-400 text-lg max-w-3xl mx-auto">Historical Summa Cum Laude Graduate. Achieved the unprecedented distinction of being the first student to graduate with Summa Cum Laude honors from the Informatics department in an accelerated 3.3 years.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:border-indigo-500/50 group transition-all duration-300">
            <div className="h-64 bg-zinc-950 p-6 relative flex items-center justify-center">
              <img src="/huawei.png" alt="Huawei Competition" className="w-full h-full object-contain drop-shadow-2xl relative z-10 group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="p-8">
              <div className="bg-indigo-500/20 text-indigo-400 font-black px-4 py-2 rounded-lg inline-block mb-4">1st Runner Up (2nd Place)</div>
              <h3 className="text-2xl font-bold text-white mb-3">Huawei ICT Competition CloudAI</h3>
              <p className="text-zinc-400 leading-relaxed">Demonstrated advanced proficiency in artificial intelligence and cloud computing on a national level by securing the second position among top universities in 2024.</p>
            </div>
          </div>

          <div className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:border-violet-500/50 group transition-all duration-300">
            <div className="h-64 bg-zinc-950 p-6 relative flex items-center justify-center">
              <img src="/bronze.png" alt="Bronze Medalist" className="w-full h-full object-contain drop-shadow-2xl relative z-10 group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="p-8">
              <div className="bg-violet-500/20 text-violet-400 font-black px-4 py-2 rounded-lg inline-block mb-4">Bronze Medalist</div>
              <h3 className="text-2xl font-bold text-white mb-3">Cipta Nusantara Fest</h3>
              <p className="text-zinc-400 leading-relaxed">Showcased strong business acumen, strategic planning, and presentation skills by developing an innovative business model and pitching it to a panel of judges in 2025.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bagian Proyek Terbaik */}
      <section id="projects" className="py-24 px-6 bg-zinc-900/80 border-t border-zinc-800 relative z-10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-black text-white mb-16 text-center tracking-wide">Engineering Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            
            {projectsData.map((project) => (
              <div key={project.id} className="bg-zinc-950 rounded-3xl overflow-hidden border border-zinc-800 hover:border-indigo-500/50 hover:-translate-y-2 group transition-all duration-300 flex flex-col shadow-xl">
                <div className="h-72 bg-zinc-900 p-6 relative flex items-center justify-center">
                  <img src={project.image} alt={project.title} className="w-full h-full object-contain drop-shadow-2xl relative z-10 group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold text-white mb-4">{project.title}</h3>
                  <p className="text-zinc-400 leading-relaxed mb-6 flex-1">{project.shortDesc}</p>
                  <button onClick={() => setActiveProject(project)} className="w-full bg-zinc-800 text-white py-3 rounded-xl font-bold hover:bg-indigo-600 active:scale-95 transition-all">
                    View Details
                  </button>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Bagian Organisasi */}
      <section id="organizations" className="py-24 px-6 bg-zinc-950 border-t border-zinc-900 relative z-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-black text-white mb-16 text-center tracking-wide">Organisational Leadership</h2>
          <div className="grid grid-cols-1 lg:grid-cols-4 md:grid-cols-2 gap-6">
            
            <div className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:border-indigo-500/50 hover:-translate-y-2 transition-all duration-300">
              <div className="h-48 bg-zinc-950 p-4 relative flex items-center justify-center">
                <img src="/org1.png" alt="P3MI West Java" className="w-full h-full object-contain drop-shadow-lg relative z-10 group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-indigo-400 mb-1">Regional Coordinator</h3>
                <h4 className="text-white font-semibold mb-3">P3MI West Java</h4>
                <p className="text-zinc-400 text-sm leading-relaxed">Directed youth development programs across West Java and effectively resolved conflicts to maintain organizational synergy.</p>
              </div>
            </div>

            <div className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:border-indigo-500/50 hover:-translate-y-2 transition-all duration-300">
              <div className="h-48 bg-zinc-950 p-4 relative flex items-center justify-center">
                <img src="/org2.png" alt="P3MI Bandung Timur" className="w-full h-full object-contain drop-shadow-lg relative z-10 group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-indigo-400 mb-1">Local Chairman</h3>
                <h4 className="text-white font-semibold mb-3">P3MI Bandung Timur</h4>
                <p className="text-zinc-400 text-sm leading-relaxed">Led local youth chapter programs, built strong community relationships, and successfully increased active member participation.</p>
              </div>
            </div>

            <div className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:border-indigo-500/50 hover:-translate-y-2 transition-all duration-300">
              <div className="h-48 bg-zinc-950 p-4 relative flex items-center justify-center">
                <img src="/org3.png" alt="HMIF ITENAS" className="w-full h-full object-contain drop-shadow-lg relative z-10 group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-indigo-400 mb-1">Tech Dev Staff</h3>
                <h4 className="text-white font-semibold mb-3">HMIF ITENAS</h4>
                <p className="text-zinc-400 text-sm leading-relaxed">Managed the official website, facilitated academic tutoring, and managed the database for accessible academic resources.</p>
              </div>
            </div>

            <div className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:border-indigo-500/50 hover:-translate-y-2 transition-all duration-300">
              <div className="h-48 bg-zinc-950 p-4 relative flex items-center justify-center">
                <img src="/org4.png" alt="PMK ITENAS" className="w-full h-full object-contain drop-shadow-lg relative z-10 group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-indigo-400 mb-1">Spiritual Affairs</h3>
                <h4 className="text-white font-semibold mb-3">PMK ITENAS</h4>
                <p className="text-zinc-400 text-sm leading-relaxed">Directed spiritual programs, fostered a supportive campus community, and executed engaging student initiatives.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Bagian Keahlian Visual Penuh Gaya */}
      <section id="skills" className="py-24 px-6 bg-zinc-900/80 border-t border-zinc-800 relative z-10 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-black text-white mb-16 tracking-wide">Creative Arsenal</h2>
          
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-indigo-400 mb-8">Hard Skills</h3>
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 justify-items-center">
              
              <div className="flex flex-col items-center gap-3 group">
                <div className="w-20 h-20 bg-zinc-800 rounded-2xl flex items-center justify-center shadow-lg group-hover:-translate-y-2 transition-transform">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" className="w-12 h-12" alt="Python" />
                </div>
                <span className="text-sm font-bold text-zinc-400">Python</span>
              </div>

              <div className="flex flex-col items-center gap-3 group">
                <div className="w-20 h-20 bg-zinc-800 rounded-2xl flex items-center justify-center shadow-lg group-hover:-translate-y-2 transition-transform">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" className="w-12 h-12" alt="JavaScript" />
                </div>
                <span className="text-sm font-bold text-zinc-400">JavaScript</span>
              </div>

              <div className="flex flex-col items-center gap-3 group">
                <div className="w-20 h-20 bg-zinc-800 rounded-2xl flex items-center justify-center shadow-lg group-hover:-translate-y-2 transition-transform">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" className="w-12 h-12" alt="SQL" />
                </div>
                <span className="text-sm font-bold text-zinc-400">SQL Database</span>
              </div>

              <div className="flex flex-col items-center gap-3 group">
                <div className="w-20 h-20 bg-zinc-800 rounded-2xl flex items-center justify-center shadow-lg group-hover:-translate-y-2 transition-transform">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" className="w-12 h-12 filter invert" alt="Web Dev" />
                </div>
                <span className="text-sm font-bold text-zinc-400">Web Dev</span>
              </div>

              <div className="flex flex-col items-center gap-3 group">
                <div className="w-20 h-20 bg-zinc-800 rounded-2xl flex items-center justify-center shadow-lg group-hover:-translate-y-2 transition-transform p-4 text-center text-xs font-black text-indigo-400 border border-indigo-500/30">
                  AI / CV
                </div>
                <span className="text-sm font-bold text-zinc-400">AI & Vision</span>
              </div>

              <div className="flex flex-col items-center gap-3 group">
                <div className="w-20 h-20 bg-zinc-800 rounded-2xl flex items-center justify-center shadow-lg group-hover:-translate-y-2 transition-transform p-4 text-center text-xs font-black text-indigo-400 border border-indigo-500/30">
                  API
                </div>
                <span className="text-sm font-bold text-zinc-400">API Engine</span>
              </div>

              <div className="flex flex-col items-center gap-3 group">
                <div className="w-20 h-20 bg-zinc-800 rounded-2xl flex items-center justify-center shadow-lg group-hover:-translate-y-2 transition-transform">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" className="w-12 h-12" alt="UI/UX" />
                </div>
                <span className="text-sm font-bold text-zinc-400">UI/UX Design</span>
              </div>

              <div className="flex flex-col items-center gap-3 group">
                <div className="w-20 h-20 bg-zinc-800 rounded-2xl flex items-center justify-center shadow-lg group-hover:-translate-y-2 transition-transform">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/canva/canva-original.svg" className="w-12 h-12" alt="Canva" />
                </div>
                <span className="text-sm font-bold text-zinc-400">Canva</span>
              </div>

              <div className="flex flex-col items-center gap-3 group">
                <div className="w-20 h-20 bg-zinc-800 rounded-2xl flex items-center justify-center shadow-lg group-hover:-translate-y-2 transition-transform p-4 text-center text-xs font-black text-indigo-400 border border-indigo-500/30">
                  VIDEO
                </div>
                <span className="text-sm font-bold text-zinc-400">Video Editing</span>
              </div>

            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-indigo-400 mb-6">Soft Skills & Leadership</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {['Leadership', 'Public Speaking', 'Analytical Thinking', 'Strategic Problem Solving', 'Time Management', 'Logical Reasoning', 'Cross-functional Collaboration', 'Adaptability', 'Resilience'].map((skill) => (
                <span key={skill} className="bg-zinc-950 border border-zinc-800 text-zinc-300 px-6 py-3 rounded-full font-bold shadow-sm cursor-default hover:bg-zinc-800 hover:scale-105 transition-all">
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Bagian Footer Interaktif dengan Sosial Media Penuh */}
      <footer id="contact" className="py-32 px-6 bg-zinc-950 text-center border-t border-zinc-900 relative z-10">
        <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight">Let Us Collaborate</h2>
        <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto font-medium">I am currently open for AI Engineer and Software Development opportunities. Push the button and let us build something massive together.</p>
        
        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 mb-16">
          <a href="mailto:berilberekhya@gmail.com" className="w-full md:w-auto flex items-center justify-center gap-3 bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-indigo-500/20 active:scale-95 transition-all duration-300">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
            Email Me
          </a>
          <a href="https://wa.link/l50h28" target="_blank" rel="noopener noreferrer" className="w-full md:w-auto flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-emerald-500/20 active:scale-95 transition-all duration-300">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            WhatsApp
          </a>
          <a href="//www.linkedin.com/in/beril-berekhya/" target="_blank" rel="noopener noreferrer" className="w-full md:w-auto flex items-center justify-center gap-3 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-white px-8 py-4 rounded-2xl font-bold active:scale-95 transition-all duration-300">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            LinkedIn
          </a>
          <a href="//www.instagram.com/berilberekhya" target="_blank" rel="noopener noreferrer" className="w-full md:w-auto flex items-center justify-center gap-3 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-white px-8 py-4 rounded-2xl font-bold active:scale-95 transition-all duration-300">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            Instagram
          </a>
        </div>

        <p className="text-zinc-500 text-sm font-medium">© {new Date().getFullYear()} Beril Berekhya. All rights reserved.</p>
      </footer>

      {/* Pop Up Detail Proyek (Modal) */}
      {activeProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/90 backdrop-blur-sm overflow-y-auto" onClick={() => setActiveProject(null)}>
          <div className="bg-zinc-900 border border-zinc-700 rounded-3xl max-w-5xl w-full my-8 shadow-2xl transform transition-all flex flex-col max-h-[90vh]" onClick={e => e.stopPropagation()}>
            
            <div className="relative flex-none">
              <div className="h-64 md:h-80 bg-zinc-950 flex items-center justify-center p-6 border-b border-zinc-800 rounded-t-3xl">
                <img src={activeProject.image} alt={activeProject.title} className="w-full h-full object-contain drop-shadow-2xl" />
              </div>
              <button onClick={() => setActiveProject(null)} className="absolute top-4 right-4 bg-zinc-800/80 hover:bg-indigo-600 text-white w-10 h-10 rounded-full font-bold flex items-center justify-center backdrop-blur-md transition-all z-10">
                X
              </button>
            </div>

            <div className="p-8 overflow-y-auto flex-1">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="text-xs font-bold text-indigo-300 bg-indigo-900/40 px-3 py-1 rounded-full">{activeProject.category}</span>
                <span className="text-xs font-bold text-zinc-300 bg-zinc-800 px-3 py-1 rounded-full">{activeProject.tech}</span>
              </div>
              <h3 className="text-3xl font-black text-white mb-4 leading-tight">{activeProject.title}</h3>
              <p className="text-zinc-400 text-lg font-medium leading-relaxed mb-8 border-l-4 border-indigo-500 pl-4">
                {activeProject.overview}
              </p>

              <div className="mb-8">
                <h4 className="text-xl font-bold text-white mb-6">Key Contributions & Impact</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeProject.highlights.map((point, index) => (
                    <div key={index} className="flex items-start gap-3 bg-zinc-950/50 p-4 rounded-xl border border-zinc-800/50 hover:border-indigo-500/30 transition-colors">
                      <svg className="w-6 h-6 text-indigo-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                      <span className="text-zinc-300 text-sm leading-relaxed">{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Render Galeri Ekstra Jika Ada */}
              {activeProject.extraImages && activeProject.extraImages.length > 0 && (
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-white mb-6">Empirical Proof & Data</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeProject.extraImages.map((imgSrc, index) => (
                      <div key={index} className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 h-56 flex items-center justify-center">
                        <img src={imgSrc} alt={`Proof ${index + 1}`} className="w-full h-full object-contain drop-shadow-md hover:scale-105 transition-transform" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tombol Aksi di Bawah Modal */}
              <div className="flex flex-col md:flex-row gap-4 mt-8">
                {activeProject.link && (
                  <a href={activeProject.link} target="_blank" rel="noopener noreferrer" className="w-full md:w-1/2 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white py-4 rounded-xl font-bold active:scale-95 transition-all">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                    Visit Live Site
                  </a>
                )}
                <button onClick={() => setActiveProject(null)} className={`w-full ${activeProject.link ? 'md:w-1/2' : ''} bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-xl font-bold active:scale-95 transition-all`}>
                  Close Details
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </main>
  );
}