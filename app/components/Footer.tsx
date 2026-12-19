import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <p>© {new Date().getFullYear()} Mohit Aggarwal</p>
        <a href="#home" className="text-link">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
