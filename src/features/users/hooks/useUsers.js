import { useCallback, useEffect, useState } from "react";
import { userService } from "../services/userService";
import { PAGE_SIZE_DEFAULT } from "@/constants";

export function useUsers() {
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [filters, setFilters] = useState({
    search: "",
    role: "",
    status: "",
    page: 1,
    pageSize: PAGE_SIZE_DEFAULT,
  });

  const fetch = useCallback(async (f = filters) => {
    let cancelled = false;
    try {
      setLoading(true);
      setError(null);
      const res = await userService.getUsers(f);
      if (!cancelled) {
        setUsers(res.data);
        setTotal(res.total);
        setTotalPages(res.totalPages);
      }
    } catch (err) {
      if (!cancelled) setError(err.message || "Failed to load users.");
    } finally {
      if (!cancelled) setLoading(false);
    }
    return () => {
      cancelled = true;
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    fetch(filters);
  }, [filters]); // eslint-disable-line react-hooks/exhaustive-deps

  function updateFilter(key, value) {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
      page: key === "page" ? value : 1, // reset page on filter change
    }));
  }

  async function deleteUser(id) {
    await userService.deleteUser(id);
    fetch(filters);
  }

  return {
    users,
    total,
    totalPages,
    loading,
    error,
    filters,
    updateFilter,
    deleteUser,
  };
}
