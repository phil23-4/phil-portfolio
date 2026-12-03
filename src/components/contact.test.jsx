import {
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Contact from "./contact";

const formspree = vi.hoisted(() => ({
  state: {},
  submit: vi.fn(),
}));

vi.mock("@formspree/react", () => ({
  useForm: () => [formspree.state, formspree.submit],
}));

describe("Contact form", () => {
  it("shows the updated contact details and inquiry copy", () => {
    formspree.state = {
      submitting: false,
      succeeded: false,
      errors: null,
    };
    render(<Contact />);

    expect(
      screen.getByText(/If you have an inquiry regarding a web development project/)
    ).toBeInTheDocument();
    expect(screen.getByText("Shanghai, China")).toBeInTheDocument();
    expect(
      screen.getByText(/open to full-time software engineering and data science/)
    ).toBeInTheDocument();
    expect(screen.getByRole("form", { name: "Contact form" })).toHaveClass(
      "order-1",
      "lg:order-2",
      "sm:p-7",
      "dark:bg-slate-800"
    );
    expect(screen.getByRole("heading", { name: "Send a message" })).toBeVisible();
    expect(screen.getByLabelText("Email")).toHaveClass(
      "dark:bg-slate-900",
      "focus:border-emerald-700"
    );
    expect(screen.getByRole("button", { name: "Send message" })).toHaveClass(
      "w-full",
      "focus-visible:outline"
    );
  });

  afterEach(() => {
    cleanup();
    formspree.submit.mockReset();
    formspree.state = {};
  });

  it("submits contact details and confirms successful delivery", async () => {
    formspree.state = {
      submitting: false,
      succeeded: false,
      errors: null,
    };
    const { rerender } = render(<Contact />);

    fireEvent.change(screen.getByLabelText("Name"), {
      target: { value: "Alex Example" },
    });
    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "alex@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Message"), {
      target: { value: "I'd like to discuss a project." },
    });
    fireEvent.submit(screen.getByRole("form", { name: "Contact form" }));

    formspree.state = {
      submitting: false,
      succeeded: true,
      errors: null,
    };
    rerender(<Contact />);

    expect(await screen.findByRole("status")).toHaveTextContent(
      "Thanks for your message. I'll get back to you soon."
    );
    expect(screen.getByLabelText("Name")).toHaveValue("");
    expect(screen.getByLabelText("Email")).toHaveValue("");
    expect(screen.getByLabelText("Message")).toHaveValue("");

    fireEvent.click(
      screen.getByRole("button", { name: "Dismiss success message" })
    );
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("shows a clear error if Formspree rejects the message", async () => {
    formspree.state = {
      submitting: false,
      succeeded: false,
      errors: {
        getFormErrors: () => [
          { message: "Please verify the CAPTCHA and try again." },
        ],
      },
    };
    render(<Contact />);

    fireEvent.change(screen.getByLabelText("Name"), {
      target: { value: "Alex Example" },
    });
    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "alex@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Message"), {
      target: { value: "I'd like to discuss a project." },
    });
    fireEvent.submit(screen.getByRole("form", { name: "Contact form" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Please verify the CAPTCHA and try again."
    );
  });
});
