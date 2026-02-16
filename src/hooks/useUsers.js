import { useCallback, useEffect, useMemo, useState } from "react";

const USERS_API = "https://jsonplaceholder.typicode.com/users";

export default function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchUsers = useCallback(async (signal) => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(USERS_API, { signal });

      if (!response.ok) {
        throw new Error(`Failed with status ${response.status}`);
      }

      const data = await response.json();
      setUsers(Array.isArray(data) ? data : []);
    } catch (requestError) {
      if (requestError?.name === "AbortError") {
        return;
      }

      setUsers([]);
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Failed to load users",
      );
      throw requestError;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchUsers(controller.signal).catch(() => {});

    return () => {
      controller.abort();
    };
  }, [fetchUsers]);

  const totalUsers = users.length;

  const uniqueCompanies = useMemo(() => {
    return new Set(users.map((user) => user?.company?.name).filter(Boolean))
      .size;
  }, [users]);

  return {
    users,
    totalUsers,
    uniqueCompanies,
    loading,
    error,
    refetch: () => fetchUsers().catch(() => {}),
  };
}
