import * as React from "react"
import { Search, Mic, History, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface SearchResult {
  id: string
  query: string
  thumbnail?: string
}

const mockSearchHistory: SearchResult[] = [
  { id: "1", query: "akbar birbal ki kahani", thumbnail: "https://picsum.photos/seed/1/80/60" },
  { id: "2", query: "mann ati sundar today full episode", thumbnail: "https://picsum.photos/seed/2/80/60" },
  { id: "3", query: "motu patlu new episode", thumbnail: "https://picsum.photos/seed/3/80/60" },
  { id: "4", query: "pati brahmachari serial", thumbnail: "https://picsum.photos/seed/4/80/60" },
  { id: "5", query: "banaras tourist places", thumbnail: "https://picsum.photos/seed/5/80/60" },
  { id: "6", query: "chanda manda cartoon", thumbnail: "https://picsum.photos/seed/6/80/60" },
  { id: "7", query: "honey bunny cartoon honey bunny cartoon", thumbnail: "https://picsum.photos/seed/7/80/60" },
  { id: "8", query: "doctor wala cartoon", thumbnail: "https://picsum.photos/seed/8/80/60" },
  { id: "9", query: "major project in react js", thumbnail: "https://picsum.photos/seed/9/80/60" },
  { id: "10", query: "full stack web development course", thumbnail: "https://picsum.photos/seed/10/80/60" },
]

export function SearchBox() {
  const [query, setQuery] = React.useState("")
  const [isOpen, setIsOpen] = React.useState(false)
  const [filteredResults, setFilteredResults] = React.useState<SearchResult[]>(mockSearchHistory)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const containerRef = React.useRef<HTMLDivElement>(null)

  // Filter results based on query
  React.useEffect(() => {
    if (query.trim() === "") {
      setFilteredResults(mockSearchHistory)
    } else {
      const filtered = mockSearchHistory.filter((item) =>
        item.query.toLowerCase().includes(query.toLowerCase())
      )
      setFilteredResults(filtered)
    }
  }, [query])

  // Handle click outside to close dropdown
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleResultClick = (result: SearchResult) => {
    setQuery(result.query)
    setIsOpen(false)
  }

  const handleClear = () => {
    setQuery("")
    inputRef.current?.focus()
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      console.log("Search for:", query)
      setIsOpen(false)
    }
  }

  return (
    <div ref={containerRef} className="relative w-full max-w-2xl min-w-2xl">
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        {/* Search Input Container */}
        <div className="relative flex flex-1 items-center">
          <div
            className={cn(
              "flex flex-1 items-center rounded-l-full border border-border bg-background transition-shadow",
              isOpen && "rounded-bl-none shadow-lg"
            )}
          >
            <Search className="ml-4 size-5 shrink-0 text-muted-foreground" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsOpen(true)}
              placeholder="Search"
              className="h-10 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-muted-foreground md:h-11 md:text-base"
            />
            {query && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="mr-1 size-8 rounded-full"
                onClick={handleClear}
              >
                <X className="size-4" />
                <span className="sr-only">Clear search</span>
              </Button>
            )}
          </div>
          
          {/* Search Button */}
          <Button
            type="submit"
            variant="secondary"
            size="icon"
            className="h-10 w-16 rounded-l-none rounded-r-full border border-l-0 border-border md:h-11"
          >
            <Search className="size-5" />
            <span className="sr-only">Search</span>
          </Button>
        </div>

        {/* Microphone Button */}
        <Button
          type="button"
          variant="secondary"
          size="icon"
          className="size-10 rounded-full md:size-11"
        >
          <Mic className="size-5" />
          <span className="sr-only">Voice search</span>
        </Button>
      </form>

      {/* Search Results Dropdown */}
      {isOpen && filteredResults.length > 0 && (
        <div className="absolute left-0 right-12 top-full z-50 mt-0 overflow-hidden rounded-b-2xl border border-t-0 border-border bg-background shadow-lg md:right-14">
          <ul className="max-h-[400px] overflow-y-auto py-2">
            {filteredResults.map((result) => (
              <li key={result.id}>
                <button
                  type="button"
                  onClick={() => handleResultClick(result)}
                  className="flex w-full items-center gap-3 px-4 py-2 text-left transition-colors hover:bg-muted"
                >
                  <History className="size-5 shrink-0 text-muted-foreground" />
                  <span className="flex-1 truncate text-sm md:text-base">{result.query}</span>
                  {result.thumbnail && (
                    <img
                      src={result.thumbnail || "/placeholder.svg"}
                      alt=""
                      className="h-10 w-14 shrink-0 rounded object-cover"
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* No results message */}
      {isOpen && query && filteredResults.length === 0 && (
        <div className="absolute left-0 right-12 top-full z-50 mt-0 rounded-b-2xl border border-t-0 border-border bg-background p-4 shadow-lg md:right-14">
          <p className="text-center text-sm text-muted-foreground">No results found</p>
        </div>
      )}
    </div>
  )
}
