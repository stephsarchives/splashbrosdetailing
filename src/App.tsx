import { MotionConfig } from "framer-motion";
import Home from "@/pages/Home";
import { StructuredData } from "@/components/StructuredData";

export default function App() {
  return (
    // reducedMotion="user" makes every Framer Motion animation respect the
    // visitor's "reduce motion" OS setting automatically.
    <MotionConfig reducedMotion="user">
      <StructuredData />
      <Home />
    </MotionConfig>
  );
}
