import { useCallback, useMemo, useState } from "react";

function usePaginate<T>(items: T[], itemsPerPage = 8) {
  const [page, setPage] = useState(1);
  const onIncrement = useCallback(() => setPage((prev) => prev + 1), []);
  const onDecrement = useCallback(() => setPage((prev) => prev - 1), []);

  const decrementDisabled = page <= 1;
  const incrementDisabled = items.length <= page * itemsPerPage;

  const paginatedItems = useMemo(
    () => items.slice(itemsPerPage * (page - 1), itemsPerPage * page),
    [page, itemsPerPage, items],
  );
  return {
    paginatedItems,
    onIncrement,
    onDecrement,
    decrementDisabled,
    incrementDisabled,
  };
}

export default usePaginate;
