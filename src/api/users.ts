import type { User, UserFormValues } from "../types/user";

const BASE = "https://z3cn85-8080.csb.app/api/users";

export async function getUsers(): Promise<User[]> {
  const res = await fetch(BASE);
  if (!res.ok) throw new Error("Failed to fetch users");
  const json = (await res.json()) as { data: { users: User[] } };
  return json.data.users;
}

export async function getUser(id: string): Promise<User> {
  const res = await fetch(`${BASE}/${id}`);
  if (!res.ok) throw new Error("User not found");
  const data = await res.json();
  console.log("API Response:", data);
  return data as User;
}

export async function createUser(props: UserFormValues): Promise<User> {
  const res = await fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(props),
  });
  if (!res.ok) {
    const err = (await res.json()) as { error?: string };
    throw new Error(err.error ?? "Failed to create user");
  }

  return res.json() as Promise<User>;
}

export async function updateUser(
  id: string,
  data: UserFormValues,
): Promise<User> {
  const res = await fetch(`${BASE}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = (await res.json()) as { error?: string };
    throw new Error(err.error ?? "Failed to update user");
  }
  return res.json() as Promise<User>;
}

export async function deleteUser(id: string): Promise<{ message: string }> {
  const res = await fetch(`${BASE}/${id}`, { method: "DELETE" });
  if (!res.ok) {
    const err = (await res.json()) as { error?: string };
    throw new Error(err.error ?? "Failed to delete user");
  }
  return res.json() as Promise<{ message: string }>;
}
