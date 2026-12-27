import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LoginForm from "./LoginForm";

// a setup function instead of the same lines in every test
function setup(onLogin = vi.fn().mockResolvedValue(undefined)) {
  render(<LoginForm onLogin={onLogin} />);
  return { user: userEvent.setup(), onLogin };
}

describe("LoginForm", () => {
  it("logs in with a valid email", async () => {
    const { user, onLogin } = setup();

    await user.type(screen.getByLabelText("Email"), "salman@example.com");
    await user.click(screen.getByRole("button", { name: "Login" }));

    expect(onLogin).toHaveBeenCalledWith("salman@example.com");
    // findBy waits until the element appears
    expect(await screen.findByRole("status")).toHaveTextContent("Welcome, salman@example.com");
  });

  it("shows an error and does not send a wrong email", async () => {
    const { user, onLogin } = setup();

    await user.type(screen.getByLabelText("Email"), "salman{Enter}"); // Enter also sends the form

    expect(screen.getByRole("alert")).toHaveTextContent("valid email");
    expect(onLogin).not.toHaveBeenCalled();
  });

  it("lets the user try again when the login fails", async () => {
    const { user } = setup(vi.fn().mockRejectedValue(new Error("500")));

    await user.type(screen.getByLabelText("Email"), "salman@example.com{Enter}");

    expect(await screen.findByRole("alert")).toHaveTextContent("Login failed");
    expect(screen.getByLabelText("Email")).toHaveValue("salman@example.com"); // the text is not lost
    expect(screen.getByRole("button", { name: "Login" })).toBeEnabled();
  });
});
