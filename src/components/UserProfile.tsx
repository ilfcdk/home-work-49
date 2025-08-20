import { useEffect, useState } from "react";

type User = {
  id: number;
  name: string;
  email: string;
};

type Props = {
  userId?: number;
};

const fetchUser = async (userId: number, signal?: AbortSignal): Promise<User> => {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, { signal });
  if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
  return (await res.json()) as User;
};

export default function UserProfile({ userId = 1 }: Props) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    setLoading(true);
    setError(null);
    setUser(null);

    fetchUser(userId, ctrl.signal)
      .then((u) => setUser(u))
      .catch((e: unknown) => {
        if ((e as any)?.name === "AbortError") return;
        setError((e as Error).message || "Unknown error");
      })
      .finally(() => setLoading(false));

    return () => ctrl.abort();
  }, [userId]);

  if (loading) return <div aria-busy="true">Loading…</div>;
  if (error) return <div role="alert">Error: {error}</div>;
  if (!user) return null;

  return (
    <section aria-label="user-profile">
      <h2>User Profile</h2>
      <p>
        <strong>Name:</strong> <span>{user.name}</span>
      </p>
      <p>
        <strong>Email:</strong>{" "}
        <a href={`mailto:${user.email}`}>{user.email}</a>
      </p>
    </section>
  );
}
