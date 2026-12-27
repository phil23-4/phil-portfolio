import { Link } from "../../router";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="shell flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/" className="display font-amsterdam text-lg leading-none">
          Phillip Chapita
        </Link>
        <p className="text-xs text-faint">
          &copy; {currentYear} Phillip Francis Chapita. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
