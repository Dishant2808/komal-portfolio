import Link from "next/link";
import BannerLayout from "../components/Common/BannerLayout";
import Footer from "../components/Footer";
import { FaCode, FaPalette, FaCogs, FaTools, FaStar } from 'react-icons/fa';

export default function About() {
    const skills = [
        { name: "React", level: 95, color: "from-Teal to-Emerald" },
        { name: "Next.js", level: 90, color: "from-Emerald to-Teal" },
        { name: "JavaScript", level: 92, color: "from-Teal to-Cyan" },
        { name: "HTML/CSS", level: 95, color: "from-Teal to-Emerald" },
        { name: "TailwindCSS", level: 90, color: "from-Emerald to-Teal" },
        { name: "Automation (n8n/Zapier)", level: 85, color: "from-Teal to-Cyan" }
    ];

    const techStack = [
        { name: "Frontend", techs: ["React", "Next.js", "JavaScript", "HTML", "CSS"], icon: FaCode },
        { name: "Design", techs: ["Bootstrap", "TailwindCSS", "SASS"], icon: FaPalette },
        { name: "Automation", techs: ["n8n", "Zapier", "Airtable"], icon: FaCogs },
        { name: "Tools", techs: ["Git", "GitHub", "CLI"], icon: FaTools }
    ];

    return (
        <BannerLayout>
            <div className="px-2 sm:px-6 py-6 lg:py-10">
                {/* Hero Section */}
                <div className="relative overflow-hidden mb-8 md:mb-12">
                    <div className="absolute inset-0 bg-gradient-to-br from-Teal/5 via-Emerald/5 to-Teal/5 rounded-3xl"></div>
                    <div className="relative card_stylings p-8 md:p-12">
                        <div className="flex flex-col lg:flex-row items-center gap-8">
                            {/* Profile Image */}
                            <div className="relative group">
                                <div className="absolute inset-0 bg-gradient-to-br from-Teal via-Emerald to-Teal rounded-3xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
                                <div className="relative w-40 h-40 rounded-3xl overflow-hidden border-4 border-white shadow-2xl">
                                    <img src="/images/profile.jpg" alt="Komal Sharma" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                </div>
                                <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-gradient-to-br from-Teal to-Emerald rounded-full flex items-center justify-center shadow-lg">
                                    <FaStar className="text-white text-xl" />
                                </div>
                            </div>

                            {/* Profile Info */}
                            <div className="flex-1 text-center lg:text-left">
                                <div className="flex items-center justify-center lg:justify-start gap-3 mb-4">
                                    <span className="pill">Front-End Developer</span>
                                    <div className="flex items-center gap-1">
                                        <div className="w-2 h-2 bg-Teal rounded-full animate-pulse"></div>
                                        <span className="text-xs text-LightGray">Available for work</span>
                                    </div>
                                </div>
                                
                                <h1 className="text-Snow text-4xl md:text-5xl font-bold font-circular-bold mb-4">
                                    Komal Sharma
                                </h1>
                                
                                <p className="text-LightGray text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-6 font-circular-normal">
                                    Experienced Web Developer with a strong background in automation workflows, process optimization, and client-focused solutions. 
                                    Skilled in building modern, scalable applications using React, Next.js, and automation tools to streamline development and business operations.
                                </p>

                                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                    <Link href="/projects" className="cta-primary inline-flex items-center gap-2 group">
                                        <span>View My Work</span>
                                        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </Link>
                                    <Link href="/resume.pdf" target="_blank" rel="noreferrer" className="cta-secondary inline-flex items-center gap-2 group">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                        </svg>
                                        <span>Download CV</span>
                                    </Link>
                                </div>
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-1 gap-4 w-full lg:w-auto">
                                <div className="stat group hover:shadow-lg transition-all duration-300">
                                    <div className="text-3xl font-bold text-Teal mb-1">3+</div>
                                    <div className="text-SilverGray text-sm font-medium">Years Experience</div>
                                </div>
                                <div className="stat group hover:shadow-lg transition-all duration-300">
                                    <div className="text-3xl font-bold text-Emerald mb-1">15+</div>
                                    <div className="text-SilverGray text-sm font-medium">Projects Delivered</div>
                                </div>
                                <div className="stat group hover:shadow-lg transition-all duration-300">
                                    <div className="text-3xl font-bold text-Teal mb-1">10+</div>
                                    <div className="text-SilverGray text-sm font-medium">Technologies</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Skills Section */}
                <div className="mb-8 md:mb-12">
                    <div className="text-center mb-8">
                        <h2 className="text-Snow text-3xl md:text-4xl font-bold font-circular-bold mb-4">Technical Expertise</h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-Teal to-Emerald rounded-full mx-auto"></div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {skills.map((skill, index) => (
                            <div key={index} className="card_stylings p-6 group hover:shadow-lg transition-all duration-300">
                                <div className="flex justify-between items-center mb-3">
                                    <span className="text-Snow font-medium">{skill.name}</span>
                                    <span className="text-LightGray text-sm">{skill.level}%</span>
                                </div>
                                <div className="w-full bg-MidNightBlack rounded-full h-2 overflow-hidden">
                                    <div 
                                        className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out group-hover:shadow-lg`}
                                        style={{ width: `${skill.level}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Tech Stack */}
                <div className="mb-8 md:mb-12">
                    <div className="text-center mb-8">
                        <h2 className="text-Snow text-3xl md:text-4xl font-bold font-circular-bold mb-4">Tech Stack</h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-Teal to-Teal rounded-full mx-auto"></div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {techStack.map((stack, index) => {
                            const IconComponent = stack.icon;
                            if (!IconComponent) return null;
                            return (
                                <div key={index} className="card_stylings p-6 group hover:shadow-lg transition-all duration-300 hover:scale-105">
                                    <div className="text-center">
                                        <div className="flex justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                                            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-Teal/10 to-Emerald/10 flex items-center justify-center border-2 border-Teal/20 group-hover:border-Teal/40 transition-all duration-300">
                                                {IconComponent && <IconComponent className="text-2xl text-Teal group-hover:text-Emerald transition-colors duration-300" />}
                                            </div>
                                        </div>
                                        <h3 className="text-Snow text-lg font-bold mb-3">{stack.name}</h3>
                                        <div className="space-y-2">
                                            {stack.techs.map((tech, techIndex) => (
                                                <div key={techIndex} className="text-SilverGray text-sm bg-MidNightBlack px-3 py-1 rounded-full">
                                                    {tech}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* About Content */}
                <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-8 md:mb-12">
                    <div className="card_stylings p-8 group hover:shadow-lg transition-all duration-300">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-gradient-to-br from-Teal to-Emerald rounded-lg flex items-center justify-center">
                                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                </svg>
                            </div>
                            <h2 className="text-Snow text-2xl font-bold font-circular-bold">What I Do</h2>
                        </div>
                        <p className="text-SilverGray leading-relaxed font-circular-normal">
                            I specialize in creating modern, responsive web applications using React and Next.js. 
                            I also design and implement automation workflows using n8n, Zapier, and Airtable to streamline 
                            business processes and reduce manual effort. From concept to deployment, I focus on clean code, 
                            optimal performance, and exceptional user experiences.
                        </p>
                    </div>

                    <div className="card_stylings p-8 group hover:shadow-lg transition-all duration-300">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-gradient-to-br from-Teal to-Teal rounded-lg flex items-center justify-center">
                                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h2 className="text-Snow text-2xl font-bold font-circular-bold">My Approach</h2>
                        </div>
                        <p className="text-SilverGray leading-relaxed font-circular-normal">
                            I believe in writing clean, readable, and maintainable code. I follow best practices, embrace modern 
                            development workflows, and always consider the long-term scalability of every solution I build. 
                            I'm passionate about automation and finding ways to make processes more efficient through technology.
                        </p>
                    </div>
                </div>

                {/* Call to Action */}
                <div className="text-center mt-6 md:mt-10">
                    <div className="card_stylings p-8 md:p-12">
                        <h3 className="text-Snow text-2xl md:text-3xl font-bold mb-4">Let's Build Something Amazing Together</h3>
                        <p className="text-LightGray text-base md:text-lg mb-8 max-w-2xl mx-auto">
                            Ready to turn your ideas into reality? I'm here to help you create exceptional digital experiences.
                        </p>
                        <div>
                            <a href="/contact" className="cta-primary inline-flex items-center gap-2 group">
                                <span>Contact Me</span>
                                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </BannerLayout>
    );
}


