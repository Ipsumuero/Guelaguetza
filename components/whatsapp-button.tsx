"use client"

import { motion } from "framer-motion"
import { MessageCircle } from "lucide-react"

export function WhatsappButton() {
    return (
        <motion.a
            href="https://wa.me/524771397313?text=Hola,%20visité%20su%20sitio%20web%20y%20me%20gustaría%20más%20información."
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 flex items-center justify-center bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:bg-[#20bd5a] transition-colors"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
            <span className="absolute -top-2 -right-2 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500"></span>
            </span>
            <MessageCircle className="w-8 h-8 fill-current" />
            <span className="sr-only">Contactar por WhatsApp</span>
        </motion.a>
    )
}
