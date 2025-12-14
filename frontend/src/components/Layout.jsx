
import Navbar from './Navbar';

// Co-authored-by: Antigravity <AI@users.noreply.github.com>

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen bg-dark-bg text-dark-text relative selection:bg-pink-500/30 overflow-x-hidden">
            {/* Background Gradients - Adjusted for new dark theme */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-pink-900/10 rounded-full blur-[120px]" />
                <div className="absolute top-[40%] left-[30%] w-[30%] h-[30%] bg-blue-900/5 rounded-full blur-[100px]" />
            </div>

            <Navbar />

            <main className="pt-28 pb-12 px-4 max-w-7xl mx-auto z-10 relative animate-fade-in">
                {children}
            </main>
        </div>
    );
};

export default Layout;
