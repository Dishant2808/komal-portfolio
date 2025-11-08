import Nav from '../components/Common/Nav/Nav';

export default function Layout({ children }) {
  return (
    <div className={`min-h-screen flex flex-col select-none font-circular bg-DeepNightBlack relative overflow-x-hidden`}>
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-Teal/3 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-Emerald/3 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-Cyan/2 rounded-full blur-3xl"></div>
      </div>

      {/* Modern Navigation - Top Bar */}
      <Nav />
      
      {/* Main Content - Full Width Modern Layout with proper spacing for fixed header */}
      <main className='flex-1 w-full relative z-10 pt-16 pb-16 lg:pb-0'>
        {children}
      </main>
    </div>
  );
}
