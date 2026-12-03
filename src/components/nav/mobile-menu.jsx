import PropTypes from "prop-types";
import { Dialog, DialogPanel } from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";

export default function MobileMenu({ onClose }) {
  return (
    <Dialog className="lg:hidden" open onClose={onClose}>
      <div className="fixed inset-0 z-50" />
      <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-5 py-5 text-gray-900 shadow-2xl dark:bg-slate-900 dark:text-slate-100 sm:max-w-sm sm:px-6 sm:py-6">
        <div className="flex items-center justify-between">
          <a href="/" className="-m-1.5 p-1.5">
            <span className="sr-only">Phillip Chapita</span>
            <p className="h-5 w-auto text-sm font-amsterdam">
              Phillip Chapita
            </p>
          </a>
          <button
            type="button"
            className="-m-2.5 inline-flex size-11 items-center justify-center rounded-md text-gray-700 transition-colors hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:focus-visible:outline-emerald-300"
            onClick={() => onClose(false)}
          >
            <span className="sr-only">Close menu</span>
            <XMarkIcon className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
        <div className="mt-6 flow-root">
          <div className="-my-6 divide-y divide-gray-500/10">
            <div className="space-y-2 py-6">
              <a
                href="/"
                className="-mx-3 flex min-h-12 items-center rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 transition-colors hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:focus-visible:outline-emerald-300"
                onClick={() => onClose(false)}
              >
                Home
              </a>
              <a
                href="#about"
                className="-mx-3 flex min-h-12 items-center rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 transition-colors hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:focus-visible:outline-emerald-300"
                onClick={() => onClose(false)}
              >
                About
              </a>
              <a
                href="#projects"
                className="-mx-3 flex min-h-12 items-center rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 transition-colors hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:focus-visible:outline-emerald-300"
                onClick={() => onClose(false)}
              >
                Portfolio
              </a>
              <a
                href="#contact"
                className="-mx-3 flex min-h-12 items-center rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 transition-colors hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:focus-visible:outline-emerald-300"
                onClick={() => onClose(false)}
              >
                Contact
              </a>
            </div>
            <div className="py-6">
              <a
                href="#contact"
                className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                onClick={() => onClose(false)}
              >
                Hire Me
              </a>
            </div>
          </div>
        </div>
      </DialogPanel>
    </Dialog>
  );
}

MobileMenu.propTypes = {
  onClose: PropTypes.func.isRequired,
};
