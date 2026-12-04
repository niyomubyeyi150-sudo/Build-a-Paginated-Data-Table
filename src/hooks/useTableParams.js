
import { useState, useEffect, useCallback } from "react";

const DEFAULT_PARAMS = {
  page: 1,
  pageSize: 10,
  sortBy: "firstName",
  order: "asc",
  q: "",
  gender: "",
};

// Only allow columns supported by the API and table
const ALLOWED_SORT_COLUMNS = [
  "firstName",
  "email",
  "phone",
  "age",
  "gender",
];

const ALLOWED_PAGE_SIZES = [10, 20, 50];

// Validate values read from the URL
function normalizeParams(values) {
  const page = Number(values.page);
  const pageSize = Number(values.pageSize);

  const q = String(values.q || "").trim();
  const gender = String(values.gender || "").toLowerCase();

  return {
    page:
      Number.isInteger(page) && page > 0
        ? page
        : DEFAULT_PARAMS.page,

    pageSize: ALLOWED_PAGE_SIZES.includes(pageSize)
      ? pageSize
      : DEFAULT_PARAMS.pageSize,

    sortBy: ALLOWED_SORT_COLUMNS.includes(values.sortBy)
      ? values.sortBy
      : DEFAULT_PARAMS.sortBy,

    order: values.order === "desc" ? "desc" : "asc",

    q,

    // Search and gender filtering use separate API endpoints
    gender: q
      ? ""
      : ["female", "male"].includes(gender)
        ? gender
        : "",
  };
}

// Read table settings from the URL
function getParamsFromURL() {
  const searchParams = new URLSearchParams(
    window.location.search
  );

  return normalizeParams({
    page: searchParams.get("page"),
    pageSize: searchParams.get("pageSize"),
    sortBy: searchParams.get("sortBy"),
    order: searchParams.get("order"),
    q: searchParams.get("q"),
    gender: searchParams.get("gender"),
  });
}

export function useTableParams() {
  const [params, setParams] = useState(getParamsFromURL);

  // Update the URL whenever table settings change
  const updateParams = useCallback(
    (updates) => {
      const nextParams = normalizeParams({
        ...params,
        ...updates,
      });

      const searchParams = new URLSearchParams();

      Object.entries(nextParams).forEach(([key, value]) => {
        if (value !== "" && value !== null && value !== undefined) {
          searchParams.set(key, String(value));
        }
      });

      const queryString = searchParams.toString();

      const newURL = queryString
        ? `${window.location.pathname}?${queryString}${window.location.hash}`
        : window.location.pathname + window.location.hash;

      window.history.pushState({}, "", newURL);

      setParams(nextParams);
    },
    [params]
  );

  // Restore settings when browser Back or Forward is clicked
  useEffect(() => {
    function handlePopState() {
      setParams(getParamsFromURL());
    }

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  // Change the current page
  const setPage = (page) => {
    updateParams({ page: Number(page) });
  };

  // Change members per page
  const setPageSize = (pageSize) => {
    updateParams({
      page: 1,
      pageSize: Number(pageSize),
    });
  };

  // Change sorting
  const setSorting = (sortBy, order) => {
    updateParams({
      page: 1,
      sortBy,
      order,
    });
  };

  // Change search and clear gender filtering when searching
  const setSearch = (q) => {
    updateParams({
      page: 1,
      q,
      ...(q.trim() ? { gender: "" } : {}),
    });
  };

  // Change gender and clear search
  const setGender = (gender) => {
    updateParams({
      page: 1,
      gender,
      q: "",
    });
  };

  return {
    params,
    updateParams,
    setPage,
    setPageSize,
    setSorting,
    setSearch,
    setGender,
  };
}
