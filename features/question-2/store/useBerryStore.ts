import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Berry } from "../types";

interface BerryState {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  
  pageSize: number;
  setPageSize: (size: number) => void;
  
  currentPage: number;
  setCurrentPage: (page: number) => void;

  selectedBerryUrl: string | null;
  setSelectedBerryUrl: (url: string | null) => void;
}

export const useBerryStore = create<BerryState>()(
  persist(
    (set) => ({
      searchQuery: "",
      setSearchQuery: (query) => set({ searchQuery: query, currentPage: 1 }), // Reset to page 1 on search
      
      pageSize: 10,
      setPageSize: (size) => set({ pageSize: size, currentPage: 1 }), // Reset to page 1 on size change
      
      currentPage: 1,
      setCurrentPage: (page) => set({ currentPage: page }),

      selectedBerryUrl: null,
      setSelectedBerryUrl: (url) => set({ selectedBerryUrl: url }),
    }),
    {
      name: "berry-storage",
      partialize: (state) => ({
        searchQuery: state.searchQuery,
        pageSize: state.pageSize,
        // We might not want to persist selectedBerryUrl or currentPage depending on UX preference, 
        // but user asked for "persistent search results", which implies query.
      }),
    }
  )
);
