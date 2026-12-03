
import { useState, useEffect, useCallback } from "react";

const DEFAULT_PARAMS = {
  page: 1,
  pageSize: 10,
  sortBy: "firstName",
  order: "asc",
  q: "",
  gender: "",
};

// Read table settings from the browser URL
function getParamsFromURL() {
  const searchParams = new URLSearchParams(window.location.search);

  return {
    page: Math.max(1, Number(searchParams.get("page")) || 1),
    pageSize: [10, 20, 50].includes(
      Number(searchParams.get("pageSize"))
    )
      ? Number(searchParams.get("pageSize"))
      : 10,
    sortBy: searchParams.get("sortBy") || "firstName",
    order: searchParams.get("order") === "desc" ? "desc" : "asc",
    q: searchParams.get("q") || "",
    gender: searchParams.get("gender") || "",
  };
}

export function useTableParams() {
  const [params, setParams] = useState(getParamsFromURL);

  // Update the URL whenever table settings change
  const updateParams = useCallback(
    (updates) => {
      const nextParams = {
        ...params,
        ...updates,
      };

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

  // Restore table settings when Back or Forward is clicked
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
  function setPage(page) {
    updateParams({ page });
  }

  // Change the number of members per page
  function setPageSize(pageSize) {
    updateParams({ page: 1, pageSize });
  }

  // Change sorting
  function setSorting(sortBy, order) {
    updateParams({ page: 1, sortBy, order });
  }

  // Change search
  function setSearch(q) {
    updateParams({ page: 1, q });
  }

  // Change gender filter
 function setGender(gender) {
  updateParams({
    page: 1,
    gender,
    q: "",
  });
}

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
