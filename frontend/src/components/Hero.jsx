
import { motion } from 'framer-motion';
import heroBanner from '../assets/hero-banner.png';

// Co-authored-by: Antigravity <AI@users.noreply.github.com>

const Hero = () => {
    return (
        <div className="relative w-full h-[400px] rounded-3xl overflow-hidden mb-12 group">
            <div className="absolute inset-0 bg-black/40 z-10" />
            <motion.img
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                src={heroBanner}
                alt="Sweet Wonderland"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />

            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center p-6">
                <motion.h1
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white via-pink-200 to-pink-400 drop-shadow-2xl mb-4"
                >
                    Sugar Rush
                </motion.h1>
                <motion.p
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-lg md:text-xl text-slate-200 max-w-2xl font-light"
                >
                    Premium confectionery delivered to your digital doorstep. <br />
                    Life is short. Make it sweet.
                </motion.p>
            </div>
        </div>
    );
};

export default Hero;
