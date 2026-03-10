import { Phone, Mail } from "lucide-react";
import { motion } from "framer-motion";

const contacts = [
  {
    label: "WhatsApp",
    href: "https://wa.me/1234567890",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        viewBox="0 0 448 512"
        className="w-6 h-6"
      >
        <path d="M380.9 97.1C339 55.1 285.4 32 229.9 32c-133.4 0-241.9 108.6-241.9 242 0 42.7 11.1 84.6 32.2 121.5L12 480l89.2-23.5c34.6 18.9 74.1 28.9 113.5 28.9h.1c133.5 0 245.9-108.6 245.9-242 0-57.2-22.6-111-63.8-152.3zm-151.1 344.7c-36.7 0-72.6-9.9-104.2-28.6l-7.5-4.5-53 14 14.1-51.7-4.9-7.8c-19.8-31.4-30.3-67.8-30.3-104.3 0-104.5 85.1-189.5 189.6-189.5 50.6 0 98.1 19.7 134 55.6 35.8 35.8 55.5 83.4 55.5 134 0 104.5-85 189.5-189.4 189.5zm101.2-138.2c-5.5-2.7-32.6-16-37.6-17.8-5-1.9-8.6-2.7-12.2 2.7-3.6 5.5-13.8 17.8-17 21.5-3.1 3.6-6.3 4-11.8 1.4-32.1-16-53.1-28.6-74.3-64.2-5.6-9.6 5.6-8.9 16.1-29.5 1.8-3.6.9-6.7-.5-9.4-1.4-2.7-12.2-29.4-16.7-40.3-4.4-10.6-8.9-9.2-12.2-9.4-3.1-.2-6.7-.2-10.3-.2-3.6 0-9.4 1.4-14.3 6.7-5 5.5-19 18.6-19 45.3 0 26.7 19.5 52.5 22.2 56.1 2.7 3.6 38.4 58.7 92.9 82.4 54.6 23.7 54.6 15.8 64.4 14.9 9.8-.8 31.9-13 36.4-25.6 4.5-12.6 4.5-23.4 3.1-25.6-1.4-2.2-5-3.6-10.5-6.3z"/>
      </svg>
    ),
  },
  {
    label: "Call",
    href: "tel:+1234567890",
    icon: <Phone className="w-6 h-6" />,
  },
  {
    label: "Email",
    href: "mailto:info@example.com",
    icon: <Mail className="w-6 h-6" />,
  },
];

const FloatingContactDock = () => {
  return (
    <div className="fixed bottom-16 right-6 z-50 flex flex-col items-end gap-4">
      {contacts.map((c) => (
        <motion.a
          key={c.label}
          href={c.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center"
          whileHover="hover"
        >
          <motion.div
            variants={{ hover: { scale: 1.06 } }}
            className="w-14 h-14 bg-white/6 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg transition-shadow duration-300 ring-0 ring-white/5"
          >
            {c.icon}
          </motion.div>
          <motion.span
            variants={{
              hover: { opacity: 1, x: 0 },
              initial: { opacity: 0, x: 8 },
            }}
            initial="initial"
            className="absolute right-full mr-3 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-sm font-medium text-white whitespace-nowrap opacity-0 transition-all pointer-events-none"
          >
            {c.label}
          </motion.span>
        </motion.a>
      ))}
    </div>
  );
};

export default FloatingContactDock;
