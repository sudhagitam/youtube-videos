/**
 * useInfiniteScroll Hook
 * Implements infinite scroll pagination for video feed
 * Features: intersection observer, pagination, loading state
 */

import { useEffect, useRef, useCallback } from 'react';

interface UseInfiniteScrollProps {
  onLoadMore: () => void;
  isLoading: boolean;
  hasMore: boolean;
  threshold?: number; // How much of the element should be visible (0-1)
}

/**
 * Hook that handles infinite scroll using Intersection Observer API
 * Triggers callback when user scrolls near bottom of page
 */
export const useInfiniteScroll = ({
  onLoadMore,
  isLoading,
  hasMore,
  threshold = 0.1,
}: UseInfiniteScrollProps) => {
  const observerTarget = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Don't observe if already loading or no more items
    if (isLoading || !hasMore) return;

    // Create intersection observer
    const observer = new IntersectionObserver(
      (entries) => {
        // If target is visible in viewport
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          onLoadMore();
        }
      },
      {
        threshold, // Trigger when element is 10% visible
        rootMargin: '50px', // Start loading 50px before reaching bottom
      }
    );

    // Start observing target element
    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    // Cleanup
    return () => {
      if (observerTarget.current) {
        observer.unobserve(observerTarget.current);
      }
    };
  }, [onLoadMore, isLoading, hasMore, threshold]);

  return observerTarget;
};

/**
 * Hook for paginating items into visible chunks
 * Returns items to display based on current page
 */
export const usePagination = <T,>(
  items: T[],
  itemsPerPage: number = 12
) => {
  const [currentPage, setCurrentPage] = useCallback(
    () => {
      return (
        items: T[],
        itemsPerPage: number
      ): { currentItems: T[]; totalPages: number; currentPage: number } => {
        const page = 1; // This would be state in real usage
        const totalPages = Math.ceil(items.length / itemsPerPage);
        const startIdx = (page - 1) * itemsPerPage;
        const endIdx = startIdx + itemsPerPage;

        return {
          currentItems: items.slice(0, endIdx),
          totalPages,
          currentPage: page,
        };
      };
    },
    []
  );

  // Simple pagination - returns items up to current page count
  const paginatedItems = items.slice(0, currentPage * itemsPerPage);
  const totalPages = Math.ceil(items.length / itemsPerPage);

  const loadMore = useCallback(() => {
    // In component, this would increment page count
  }, []);

  return {
    paginatedItems,
    totalPages,
    canLoadMore: paginatedItems.length < items.length,
    loadMore,
  };
};

export default useInfiniteScroll;
