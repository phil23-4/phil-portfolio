import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Contact from "./contact";

describe("Contact", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("shows the contact details and the message form", () => {
    render(<Contact />);

    expect(
      screen.getByRole("heading", { name: "Contact" })
    ).toBeInTheDocument();
    expect(screen.getByText("Let's talk.")).toBeInTheDocument();
    expect(screen.getByText("Open to full-time roles")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "info@phillipchapita.com" })
    ).toHaveAttribute("href", "mailto:info@phillipchapita.com");

    expect(
      screen.getByRole("form", { name: "Contact form" })
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Name")).toBeRequired();
    expect(screen.getByLabelText("Email")).toHaveAttribute("type", "email");
    expect(screen.getByLabelText("Message")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Send message" })
    ).not.toBeDisabled();
  });

  it("submits the message and confirms delivery", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);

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

    expect(await screen.findByRole("status")).toHaveTextContent(
      "Thanks for your message. I'll get back to you soon."
    );
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][0]).toContain("formspree.io");
    expect(screen.getByLabelText("Name")).toHaveValue("");
    expect(screen.getByLabelText("Email")).toHaveValue("");
    expect(screen.getByLabelText("Message")).toHaveValue("");
  });

  it("shows a clear error when the request is rejected", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({
        errors: [{ message: "Please verify the CAPTCHA and try again." }],
      }),
    });
    vi.stubGlobal("fetch", fetchMock);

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
    await waitFor(() => {
      expect(screen.getByLabelText("Message")).toHaveValue(
        "I'd like to discuss a project."
      );
    });
  });
});
