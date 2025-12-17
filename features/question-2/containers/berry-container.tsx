"use client";

import React, { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchAllBerries } from "../hooks/api";
import { useBerryStore } from "../store/useBerryStore";
import { Input } from "@/components/ui/input";

import { Search } from "lucide-react";
import { BerryPagination } from "../components/berry-pagination";
import { BerryDetailView } from "../components/berry-detail-view";
import { useTranslations } from "next-intl";
import BerryTableComponents from "../components/berry-table-components";

// ... imports

import { useDebounce } from "use-debounce";

// ... imports

export const BerryContainer = () => {
  const tTable = useTranslations("Table");
  const tQuestion2 = useTranslations("Question2");

  const {
    searchQuery,
    setSearchQuery,
    pageSize,
    setPageSize,
    currentPage,
    setCurrentPage,
    selectedBerryUrl,
    setSelectedBerryUrl,
  } = useBerryStore();

  const [debouncedSearchQuery] = useDebounce(searchQuery, 500);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["berries"],
    queryFn: fetchAllBerries,
  });

  const filteredBerries = useMemo(() => {
    if (!data?.results) return [];

    let result = [...data.results];

    if (debouncedSearchQuery) {
      const lowerQuery = debouncedSearchQuery.toLowerCase();
      result = result.filter((berry) =>
        berry.name.toLowerCase().includes(lowerQuery)
      );
    }

    result.sort((a, b) => a.name.localeCompare(b.name));

    return result;
  }, [data, debouncedSearchQuery]);

  const totalItems = filteredBerries.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const paginatedBerries = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredBerries.slice(startIndex, startIndex + pageSize);
  }, [filteredBerries, currentPage, pageSize]);

  // Handlers
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handlePageSizeChange = (value: number) => {
    setPageSize(value);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleDetailClick = (url: string) => {
    setSelectedBerryUrl(url);
  };

  if (isError) {
    return <div className="text-destructive">Failed to load berries.</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={tQuestion2("description")}
            value={searchQuery}
            onChange={handleSearchChange}
            className="pl-8"
          />
        </div>
      </div>

      <div className="rounded-md border">
        <BerryTableComponents
          currentPage={currentPage}
          pageSize={pageSize}
          isLoading={isLoading}
          paginatedBerries={paginatedBerries}
          handleDetailClick={handleDetailClick}
          selectedBerryUrl={selectedBerryUrl}
        />
      </div>

      {totalPages > 0 && (
        <BerryPagination
          currentPage={currentPage}
          totalPages={totalPages}
          handlePageChange={handlePageChange}
          handleItemsPerPageChange={handlePageSizeChange}
          itemsPerPage={pageSize}
        />
      )}

      {selectedBerryUrl && <BerryDetailView url={selectedBerryUrl} />}
    </div>
  );
};
