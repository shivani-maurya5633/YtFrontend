'use client'

import * as React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface TagSliderProps {
  tags?: string[]
  onTagSelect?: (tag: string) => void
}

 function CategoryBar({ 
  tags = [
    'Indian pop music',
    'Indian soap operas',
    'Storytelling',
    'Playlists',
    'Live',
    'Neha Kakkar',
    'Arijit Singh',
    'Web Development',
    'Atif Aslam',
    'Lo-fi',
    'Jazz',
    'Electronic'
  ],
  onTagSelect
}: TagSliderProps) {
  const [selectedTag, setSelectedTag] = React.useState<string>(tags[0])
  const scrollContainerRef = React.useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = React.useState(false)
  const [canScrollRight, setCanScrollRight] = React.useState(true)

  const checkScroll = () => {
    const container = scrollContainerRef.current
    if (container) {
      setCanScrollLeft(container.scrollLeft > 0)
      setCanScrollRight(
        container.scrollLeft < container.scrollWidth - container.clientWidth - 10
      )
    }
  }

  React.useEffect(() => {
    checkScroll()
    const container = scrollContainerRef.current
    if (container) {
      container.addEventListener('scroll', checkScroll)
      return () => container.removeEventListener('scroll', checkScroll)
    }
  }, [])

  const scroll = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current
    if (container) {
      const scrollAmount = 300
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      })
    }
  }

  const handleTagClick = (tag: string) => {
    setSelectedTag(tag)
    onTagSelect?.(tag)
  }

  return (
    <div className="w-full bg-background">
      <div className="flex items-center gap-2 px-4 py-4">
        {/* Left Arrow */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => scroll('left')}
          disabled={!canScrollLeft}
          className="h-10 w-10 flex-shrink-0"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>

        {/* Tags Container */}
        <div
          ref={scrollContainerRef}
          className="flex gap-3 overflow-x-auto flex-1 scroll-smooth"
          style={{
            scrollBehavior: 'smooth',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => handleTagClick(tag)}
              className={cn(
                'whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 flex-shrink-0',
                selectedTag === tag
                  ? 'bg-muted text-foreground border-b-2 border-muted-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Right Arrow */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => scroll('right')}
          disabled={!canScrollRight}
          className="h-10 w-10 flex-shrink-0"
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>
    </div>
  )
}

export default CategoryBar