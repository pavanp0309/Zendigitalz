import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PromoModal = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const hasSeen = sessionStorage.getItem("agencyPromoSeen");

    if (!hasSeen) {
      const timer = setTimeout(() => {
        setOpen(true);
        sessionStorage.setItem("agencyPromoSeen", "true");
      }, 60000); // show after 60 seconds

      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.92, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-4xl bg-white rounded-xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
          >
            {/* LEFT PANEL */}
            <div className="md:w-1/3 bg-black text-white p-10 flex flex-col justify-center">
              <h2 className="text-3xl font-semibold tracking-wide text-accent">
                GROWTH
              </h2>
              <h2 className="text-4xl font-bold">
                BLUEPRINT
              </h2>

              <div className="mt-6">
                <p className="text-xs tracking-widest text-white/60 mb-2">
                  RECEIVE YOUR
                </p>
                <p className="text-5xl font-bold">
                  FREE
                </p>
                <p className="mt-2 text-sm opacity-70">
                  STRATEGIC AUDIT
                </p>
              </div>
            </div>

            {/* RIGHT PANEL */}
            <div className="md:w-2/3 p-10 md:p-14 flex flex-col justify-center relative">
              {/* Close */}
              <button
                onClick={() => setOpen(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-black text-xl"
              >
                ✕
              </button>

              <p className="text-xs uppercase tracking-wide text-gray-500 mb-4">
                Enter your email to unlock
              </p>

              <h3 className="text-2xl font-semibold text-black mb-6">
                Where should we send your growth strategy?
              </h3>

              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full border border-gray-300 rounded-md px-4 py-3 mb-4 focus:outline-none focus:ring-2 focus:ring-accent"
              />

              <button className="w-full bg-accent hover:opacity-90 text-black py-3 rounded-md font-semibold transition">
                UNLOCK MY STRATEGY
              </button>

              <button
                onClick={() => setOpen(false)}
                className="mt-4 text-sm text-gray-500 underline"
              >
                No Thanks
              </button>

              <p className="mt-6 text-xs text-gray-400">
                We’ll send a personalized breakdown outlining positioning,
                acquisition gaps, and scalable growth opportunities.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PromoModal;