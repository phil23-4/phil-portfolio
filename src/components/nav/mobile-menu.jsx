import PropTypes from "prop-types";
import { track } from "@vercel/analytics";
import { Dialog, DialogPanel } from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { Link } from "../../router";
import { navLinks } from "../../data/nav";
import { resumes } from "../../data/resumes";

export default function MobileMenu({ onClose }) {
  return (
    <Dialog className="md:hidden" open onClose={onClose}>
      <div className="fixed inset-0 z-50 bg-foreground/20 backdrop-blur-sm" />
      <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full max-w-sm overflow-y-auto border-l border-border bg-background px-6 py-5">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="display font-amsterdam text-lg leading-none"
            onClick={onClose}
          >
            Phillip Chapita
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
            onClick={onClose}
          >
            <span className="sr-only">Close menu</span>
            <XMarkIcon className="size-5" aria-hidden="true" />
          </button>
        </div>

        <nav className="mt-8 flex flex-col" aria-label="Mobile">
          <Link
            to="/"
            onClick={onClose}
            className="border-b border-border py-3.5 text-base text-foreground transition-colors hover:text-highlight"
          >
            Home
          </Link>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={onClose}
              className="border-b border-border py-3.5 text-base text-foreground transition-colors hover:text-highlight"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-8 flex flex-col gap-3">
          {resumes.map((resume) => (
            <a
              key={resume.id}
              className="btn w-full"
              href={resume.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                track("Resume Downloaded", {
                  source: "mobile-menu",
                  resume: resume.id,
                })
              }
            >
              {resume.label}
            </a>
          ))}
        </div>
      </DialogPanel>
    </Dialog>
  );
}

MobileMenu.propTypes = {
  onClose: PropTypes.func.isRequired,
};
