import { cn } from "@/lib/utils";

interface FaqSearchAndFilterProps {
  categories: string[];
  activeCategory: string;
  onSelectCategory: (category: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function FaqSearchAndFilter({
  categories,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
}: FaqSearchAndFilterProps) {
  return (
    <>
      <h2 className="text-3xl font-bold text-navy">FAQ's</h2>
      <p className="text-sm text-muted-foreground mt-2">
        Common question you may have
      </p>

      <div className="mt-8 flex w-full max-w-md items-center rounded-full bg-[#eff6ff] p-1">
        <input
          type="text"
          placeholder="Search Faq"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="flex-1 bg-transparent px-5 py-2.5 text-sm outline-none placeholder:text-navy/40"
        />
        <button className="rounded-full bg-[#1e40af] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1e40af]/90">
          Search
        </button>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onSelectCategory(cat)}
            className={cn(
              "rounded-md px-5 py-2 text-xs font-medium transition-colors",
              activeCategory === cat
                ? "border border-[#1e40af] text-[#1e40af] bg-[#eff6ff]"
                : "bg-[#f1f5f9] text-navy/70 hover:bg-[#e2e8f0]"
            )}
          >
            {cat}
          </button>
        ))}
      </div>
    </>
  );
}
