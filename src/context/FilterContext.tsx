import { createContext, useContext, useState, type ReactNode } from "react";

type Filter = "all" | "completed" | "pending";

interface FilterContextType {
    filter: Filter;
    setFilter: (filter: Filter) => void;
}

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export function FilterProvider({ children }: { children: ReactNode }) {
    const [filter, setFilter] = useState<Filter>("all");

    return (
        <FilterContext.Provider value={{ filter, setFilter }}>
            {children}
        </FilterContext.Provider>
    );
}

export function useFilter() {
    const ctx = useContext(FilterContext);
    if (!ctx) {
        throw new Error("useFilter must be used inside FilterProvider");
    }
    return ctx;
}
