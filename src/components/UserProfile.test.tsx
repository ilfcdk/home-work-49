import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import UserProfile from "./UserProfile";

const mockUser = {
  id: 1,
  name: "Leanne Graham",
  email: "Sincere@april.biz",
};

beforeEach(() => {
  vi.restoreAllMocks();
});

afterEach(() => {
  vi.clearAllMocks();
});

describe("UserProfile", () => {
  it("показує індикатор завантаження під час запиту", () => {
    const pending = new Promise<Response>(() => {});
    vi.spyOn(globalThis, "fetch").mockReturnValue(
      pending as unknown as Promise<Response>
    );

    render(<UserProfile userId={1} />);
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it("відображає дані користувача після успішного запиту", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify(mockUser), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    );

    render(<UserProfile userId={1} />);

    await waitFor(() => expect(screen.queryByText(/loading/i)).not.toBeInTheDocument());

    expect(screen.getByRole("heading", { name: /user profile/i })).toBeInTheDocument();
    expect(screen.getByText(mockUser.name)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: mockUser.email })).toHaveAttribute(
      "href",
      `mailto:${mockUser.email}`
    );
  });

  it("відображає повідомлення про помилку (мережа)", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("Network down"));

    render(<UserProfile userId={1} />);

    await screen.findByRole("alert");
    expect(screen.getByRole("alert")).toHaveTextContent(/network down/i);
  });

  it("відображає повідомлення про помилку, якщо API повертає 500", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response("Bad", { status: 500 })
    );

    render(<UserProfile userId={1} />);

    await screen.findByRole("alert");
    expect(screen.getByRole("alert")).toHaveTextContent(/500/);
  });
});
