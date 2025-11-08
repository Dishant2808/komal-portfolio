import { FaHandshake } from 'react-icons/fa'
import { MdWork } from 'react-icons/md'
import { ImHome } from 'react-icons/im'
import { HiIdentification, HiAcademicCap } from 'react-icons/hi'
import Link from 'next/link'
import { useRouter } from 'next/router'


const Nav = () => {
    const router = useRouter();

    const navLinks = [
        { href: "/", label: "Home", icon: ImHome },
        { href: "/about", label: "About", icon: HiIdentification },
        { href: "/education", label: "Education", icon: HiAcademicCap },
        { href: "/experience", label: "Experience", icon: MdWork },
        { href: "/projects", label: "Projects", icon: MdWork },
        { href: "/contact", label: "Contact", icon: FaHandshake }
    ];

    const getActive = (path) => router.pathname === path;

    return (
        <>
            {/* Modern Top Navigation (Desktop) */}
            <div className="hidden lg:block fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-white/90 border-b border-DarkGray/20 shadow-md">
                <nav className="container mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
                    {/* Logo/Name */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="relative">
                            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-Teal via-Emerald to-Cyan flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-300 group-hover:shadow-xl">
                                <span className="text-white font-bold text-lg">K</span>
                            </div>
                            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-Teal to-Emerald opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-300"></div>
                        </div>
                        <span className="text-Snow font-bold text-lg font-circular-bold">Komal Sharma</span>
                    </Link>

                    {/* Navigation Links */}
                    <div className="flex items-center gap-2">
                        {navLinks.map((link) => {
                            const IconComponent = link.icon;
                            const isActive = getActive(link.href);
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 group ${
                                        isActive
                                            ? 'text-Teal bg-Teal/10 shadow-sm'
                                            : 'text-SilverGray hover:text-Teal hover:bg-Teal/5'
                                    }`}
                                >
                                    {isActive && (
                                        <>
                                            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-Teal via-Emerald to-Cyan rounded-full"></span>
                                            <span className="absolute inset-0 rounded-xl bg-Teal/5 border border-Teal/10"></span>
                                        </>
                                    )}
                                    <span className="relative flex items-center gap-2">
                                        <IconComponent className={`text-base transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                                        <span className="font-medium">{link.label}</span>
                                    </span>
                                </Link>
                            );
                        })}
                    </div>
                </nav>
            </div>

            {/* Modern Bottom Navigation (Mobile) */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 backdrop-blur-lg bg-white/95 border-t border-DarkGray/20 shadow-xl">
                <nav className="h-16 flex items-stretch justify-stretch px-0">
                    {navLinks.map((link) => {
                        const IconComponent = link.icon;
                        const isActive = getActive(link.href);
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`flex-1 flex flex-col items-center justify-center gap-1 py-2 text-[11px] transition-all duration-300 relative ${
                                    isActive
                                        ? 'text-Teal'
                                        : 'text-SilverGray'
                                }`}
                            >
                                {isActive && (
                                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-Teal via-Emerald to-Cyan rounded-b-full"></div>
                                )}
                                <div className={`relative ${isActive ? 'scale-110' : ''} transition-transform duration-300`}>
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                                        isActive 
                                            ? 'bg-Teal/10 border border-Teal/20' 
                                            : 'hover:bg-Teal/5'
                                    }`}>
                                        <IconComponent className="text-xl" />
                                    </div>
                                    {isActive && (
                                        <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-Teal rounded-full shadow-lg"></span>
                                    )}
                                </div>
                                <span className={`font-medium ${isActive ? 'font-semibold' : ''}`}>{link.label}</span>
                            </Link>
                        );
                    })}
                </nav>
            </div>
        </>
    )
}

export default Nav
