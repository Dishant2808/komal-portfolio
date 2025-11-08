import Footer from '../components/Footer';
import Banner from '../components/HomeComponents/Banner';
import MyExpertise from '../components/HomeComponents/Expertise/MyExpertise';
import Recommendations from '../components/HomeComponents/Recommendations/Recommendations';
import ClientReviews from '../components/HomeComponents/ClientReviews/ClientReviews';
// import { Link } from 'react-scroll';
import Link from 'next/link';
import { HiUser, HiBriefcase, HiAcademicCap, HiMail } from 'react-icons/hi';
import { FaCode, FaPalette, FaCogs, FaTools, FaStar } from 'react-icons/fa';

const home = () => {
    const stats = [
        { number: "3+", label: "Years Experience", color: "text-Teal" },
        { number: "15+", label: "Projects Delivered", color: "text-Emerald" },
        { number: "10+", label: "Technologies", color: "text-Teal" },
        { number: "100%", label: "Client Satisfaction", color: "text-Cyan" }
    ];

    const quickLinks = [
        { title: "About Me", description: "Learn about my journey", link: "/about", icon: HiUser },
        { title: "My Work", description: "View my projects", link: "/projects", icon: HiBriefcase },
        { title: "Experience", description: "Professional background", link: "/experience", icon: HiAcademicCap },
        { title: "Contact", description: "Get in touch", link: "/contact", icon: HiMail }
    ];

    return (
        <div className="Home-Page">
            {/* Modern Hero Section - Split Design */}
            <section className="relative min-h-screen flex items-center overflow-hidden pt-8 lg:pt-16">
                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-Teal/5 via-Emerald/5 to-Teal/5"></div>
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-20 left-10 w-96 h-96 bg-Teal/10 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-Emerald/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-Teal/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
                </div>

                <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
                        {/* Left Side - Content */}
                        <div className="text-center lg:text-left space-y-6 lg:space-y-8">
                            {/* Greeting Badge */}
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-Teal/10 border border-Teal/20 mb-4">
                                <div className="w-2 h-2 bg-Teal rounded-full animate-pulse"></div>
                                <span className="text-Teal text-sm font-medium">Available for opportunities</span>
                            </div>

                            {/* Main Heading */}
                            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-Snow font-circular-bold leading-tight">
                                Hi, I'm{' '}
                                <span className="bg-gradient-to-r from-Teal via-Emerald to-Teal bg-clip-text text-transparent">
                                    Komal
                                </span>
                                <br />
                                <span className="text-3xl md:text-5xl lg:text-6xl">Front-End Developer</span>
                            </h1>

                            {/* Description */}
                            <p className="text-base md:text-lg text-SilverGray max-w-xl leading-relaxed font-circular-normal">
                                Experienced Web Developer specializing in React, Next.js, and automation workflows. 
                                I build modern, scalable applications and streamline business processes through innovative solutions.
                            </p>

                            {/* CTA Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                <Link 
                                    href="/projects" 
                                    className="cta-primary inline-flex items-center justify-center gap-2 group"
                                >
                                    <span>View My Work</span>
                                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </Link>
                                <Link href="/contact" className="cta-secondary inline-flex items-center justify-center gap-2 group">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    <span>Get In Touch</span>
                                </Link>
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6">
                                {stats.map((stat, index) => (
                                    <div key={index} className="text-center lg:text-left group">
                                        <div className={`text-3xl md:text-4xl font-bold ${stat.color} mb-1 group-hover:scale-110 transition-transform duration-300`}>
                                            {stat.number}
                                        </div>
                                        <div className="text-SilverGray text-sm font-medium">
                                            {stat.label}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right Side - Profile Image with Creative Design */}
                        <div className="hidden lg:flex items-center justify-center relative">
                            <div className="relative w-full max-w-md">
                                {/* Decorative Elements */}
                                <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-Teal/20 to-Emerald/20 rounded-full blur-2xl"></div>
                                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-gradient-to-br from-Teal/20 to-Cyan/20 rounded-full blur-2xl"></div>
                                
                                {/* Profile Image Container */}
                                <div className="relative group">
                                    <div className="absolute inset-0 bg-gradient-to-br from-Teal via-Emerald to-Teal rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500 transform rotate-6"></div>
                                    <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-2xl transform group-hover:scale-105 transition-transform duration-500">
                                        <img 
                                            src="/images/profile.jpg" 
                                            alt="Komal Sharma" 
                                            className="w-full h-auto object-cover"
                                        />
                                    </div>
                                    {/* Floating Badge */}
                                    <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-gradient-to-br from-Teal to-Emerald rounded-full flex items-center justify-center shadow-xl border-4 border-white transform group-hover:rotate-12 transition-transform duration-500">
                                        <FaStar className="text-white text-2xl" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Mobile Profile Image */}
                        <div className="lg:hidden flex justify-center mb-8">
                            <div className="relative group">
                                <div className="absolute inset-0 bg-gradient-to-br from-Teal via-Emerald to-Teal rounded-full blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
                                <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-2xl">
                                    <img src="/images/profile.jpg" alt="Komal Sharma" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                </div>
                                <div className="absolute -bottom-2 -right-2 w-14 h-14 bg-gradient-to-br from-Teal to-Emerald rounded-full flex items-center justify-center shadow-lg">
                                    <FaStar className="text-white text-xl" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden lg:block">
                    <svg className="w-6 h-6 text-LightGray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </div>
            </section>

            {/* Modern Quick Navigation Section */}
            <section className="py-16 md:py-20 relative">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-Snow mb-4 font-circular-bold">
                            Explore My <span className="bg-gradient-to-r from-Teal to-Emerald bg-clip-text text-transparent">World</span>
                        </h2>
                        <div className="w-32 h-1 bg-gradient-to-r from-Teal via-Emerald to-Teal rounded-full mx-auto"></div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {quickLinks.map((link, index) => {
                            const IconComponent = link.icon;
                            if (!IconComponent) return null;
                            return (
                                <Link
                                    key={index} 
                                    href={link.link}
                                    className="group relative overflow-hidden rounded-2xl bg-white border-2 border-DarkGray/40 p-8 hover:border-Teal/50 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                                >
                                    {/* Gradient Background on Hover */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-Teal/5 via-Emerald/5 to-Teal/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    
                                    <div className="relative z-10 text-center">
                                        <div className="flex justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-Teal/10 to-Emerald/10 flex items-center justify-center border-2 border-Teal/20 group-hover:border-Teal/50 group-hover:bg-gradient-to-br group-hover:from-Teal/20 group-hover:to-Emerald/20 transition-all duration-300">
                                                {IconComponent && <IconComponent className="text-3xl text-Teal group-hover:text-Emerald transition-colors duration-300" />}
                                            </div>
                                        </div>
                                        <h3 className="text-Snow text-xl font-bold mb-2 group-hover:text-Teal transition-colors duration-300">
                                            {link.title}
                                        </h3>
                                        <p className="text-LightGray text-sm leading-relaxed">
                                            {link.description}
                                        </p>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Modern Expertise Section */}
            <section id="expertise" className="py-16 md:py-20 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-Teal/5 to-transparent"></div>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-Snow mb-4 font-circular-bold">
                            My <span className="bg-gradient-to-r from-Teal to-Teal bg-clip-text text-transparent">Expertise</span>
                        </h2>
                        <div className="w-32 h-1 bg-gradient-to-r from-Teal via-Teal to-Emerald rounded-full mx-auto"></div>
                        <p className="text-LightGray text-lg mt-6 max-w-2xl mx-auto">
                            Technologies and skills I use to bring your ideas to life
                        </p>
                    </div>
                    <MyExpertise />
                </div>
            </section>

            {/* Modern Call to Action */}
            <section className="py-16 md:py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-Teal/10 via-Emerald/10 to-Teal/10"></div>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="card_stylings p-10 md:p-14 relative overflow-hidden">
                            {/* Decorative Elements */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-Teal/10 to-Emerald/10 rounded-full blur-3xl"></div>
                            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-br from-Teal/10 to-Cyan/10 rounded-full blur-3xl"></div>
                            
                            <div className="relative z-10">
                                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-Snow mb-6 font-circular-bold">
                                    Ready to Start Your Next <span className="bg-gradient-to-r from-Teal to-Emerald bg-clip-text text-transparent">Project</span>?
                                </h2>
                                <p className="text-LightGray text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
                                    Let's collaborate and create something amazing together. I'm here to help you achieve your goals.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <Link href="/contact" className="cta-primary inline-flex items-center justify-center gap-2 group">
                                        <span>Start a Project</span>
                                        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </Link>
                                    <Link href="/projects" className="cta-secondary inline-flex items-center justify-center gap-2 group">
                                        <span>View Portfolio</span>
                                        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                        </svg>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <Footer /> */}
        </div>
    )
}

export default home