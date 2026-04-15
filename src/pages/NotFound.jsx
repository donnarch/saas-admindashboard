import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, ArrowLeft } from "lucide-react";
import { fadeUpVariants } from "@/utils/animations/variants";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex items-center justify-center
                    bg-neutral-50 dark:bg-neutral-950 p-6"
    >
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                        w-125 h-125 rounded-full
                        bg-indigo-500/5 dark:bg-indigo-500/6 blur-3xl"
        />
      </div>

      <motion.div
        variants={fadeUpVariants}
        initial="hidden"
        animate="visible"
        className="text-center max-w-md relative"
      >
        {/* 404 */}
        <p
          className="text-8xl font-black text-neutral-100 dark:text-neutral-800
                      select-none mb-2 tracking-tighter"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          404
        </p>

        <h1
          className="text-2xl font-bold text-neutral-900 dark:text-white
                       tracking-tight mb-3"
        >
          Page not found
        </h1>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-8 leading-relaxed">
          The page you're looking for doesn't exist or has been moved. Check the
          URL or head back home.
        </p>

        <div className="flex items-center justify-center gap-3">
          <Button
            variant="secondary"
            size="md"
            iconLeft={<ArrowLeft size={15} />}
            onClick={() => window.history.back()}
          >
            Go back
          </Button>
          <Link to="/">
            <Button variant="primary" size="md" iconLeft={<Home size={15} />}>
              Dashboard
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
