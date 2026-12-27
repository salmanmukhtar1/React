import { useState } from "react";

interface Props {
  onLogin: (email: string) => Promise<void>;
}

function LoginForm({ onLogin }: Props) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  async function handleSubmit() {
    if (!email.includes("@")) {
      setError("Please enter a valid email");
      return;
    }
    setError("");
    setStatus("sending");
    try {
      await onLogin(email);
      setStatus("done");
    } catch {
      setStatus("idle");
      setError("Login failed. Please try again");
    }
  }

  if (status === "done") return <p role="status">Welcome, {email}</p>;

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        void handleSubmit();
      }}
    >
      <label>
        Email <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
      </label>
      <button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Please wait..." : "Login"}
      </button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}

export default LoginForm;
