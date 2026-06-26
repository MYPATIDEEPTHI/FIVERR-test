"use client";

import React, { useState, useRef, useEffect } from 'react';
import { getCategories } from '@/lib/data/categories-service';
import { getSubCategories } from '@/lib/data/sub-categories-service';
import { useRouter } from 'next/navigation';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [fetchedCategories, setFetchedCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [subCategoriesMap, setSubCategoriesMap] = useState<Record<string, any[]>>({});
  const modalRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'hidden';
      loadCategories();
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const loadCategories = async () => {
    setLoading(true);
    try {
      const cats = await getCategories();
      setFetchedCategories(cats || []);

      // Load sub-categories for each category
      const subCatsMap: Record<string, any[]> = {};
      for (const cat of cats) {
        try {
          const subCats = await getSubCategories(cat.slug);
          subCatsMap[cat.slug] = subCats || [];
        } catch (error) {
          console.error(`Failed to load sub-categories for ${cat.slug}:`, error);
          subCatsMap[cat.slug] = [];
        }
      }
      setSubCategoriesMap(subCatsMap);
    } catch (error) {
      console.error('Failed to load categories:', error);
      setFetchedCategories([]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const handleSearch = () => {
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      onClose();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleCategoryClick = (categorySlug: string) => {
    router.push(`/categories/${categorySlug}`);
    onClose();
  };

  const handleSubCategoryClick = (categorySlug: string, subCategorySlug: string) => {
    router.push(`/categories/${categorySlug}?subCategory=${subCategorySlug}`);
    onClose();
  };

  const filteredCategories = fetchedCategories.filter(cat =>
    cat.label?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cat.slug?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const popularTags = fetchedCategories.slice(0, 5).map(cat => cat.label || cat.name);

  return (
    <div className="fixed inset-0 z-[9999] flex items-start justify-center bg-black/50 backdrop-blur-sm p-4 pt-20">
      <div
        ref={modalRef}
        className="relative w-full max-w-[660px] max-h-[80vh] bg-white rounded-lg border border-[#e2e4ed] shadow-2xl overflow-hidden flex flex-col"
      >
        <div className="p-6 overflow-y-auto flex-1">
          {/* Search Bar */}
          <div className="flex items-center gap-2.5 mb-4">
            <svg className="w-4 h-4 text-[#9aa0b4]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search for products, launches, or people..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 border-none outline-none text-sm text-[#1a1a2e] bg-white placeholder:text-[#9aa0b4]"
            />
            <button
              onClick={handleSearch}
              className="flex items-center justify-center w-7 h-7 rounded-full bg-[#eef0f8] border-none cursor-pointer hover:bg-[#e2e4ed] transition-colors"
              aria-label="Submit search"
            >
              <svg className="w-3.5 h-3.5 text-[#4b587c]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>

          <div className="h-px bg-[#e2e4ed] mb-5" />

          {/* Popular Launch Tags */}
          <div className="mb-5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#9aa0b4] mb-3">
              Popular categories
            </p>
            <div className="flex flex-wrap gap-2 mb-2">
              {popularTags.map((tag: string, index: number) => (
                <button
                  key={index}
                  onClick={() => {
                    const cat = fetchedCategories.find(c => c.name === tag);
                    if (cat) handleCategoryClick(cat.slug);
                  }}
                  className="text-xs font-semibold text-[#4b587c] bg-[#eef0f8] rounded-full px-3.5 py-1 cursor-pointer border-none hover:opacity-60 transition-opacity"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Product Categories */}
          <div className="flex flex-col gap-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#9aa0b4] mb-1">
              All categories
            </p>

            {loading ? (
              <div className="text-sm text-gray-500">Loading categories...</div>
            ) : (
              filteredCategories.map((category: any) => (
                <div
                  key={category.slug}
                  className="border border-[#e2e4ed] rounded-lg p-3.5 bg-white"
                >
                  <div className="flex justify-between items-center mb-2.5">
                    <button
                      onClick={() => handleCategoryClick(category.slug)}
                      className="text-sm font-semibold text-[#1a1a2e] cursor-pointer hover:opacity-70 transition-opacity"
                    >
                      {category.label || category.name}
                    </button>
                  </div>
                  {subCategoriesMap[category.slug] && subCategoriesMap[category.slug].length > 0 && (
                    <div className="grid grid-cols-3 gap-x-4 gap-y-1.5">
                      {subCategoriesMap[category.slug].map((subCat: any) => (
                        <button
                          key={subCat.slug}
                          onClick={() => handleSubCategoryClick(category.slug, subCat.slug)}
                          className="text-sm text-[#4b587c] cursor-pointer text-left hover:opacity-60 transition-opacity"
                        >
                          {subCat.label || subCat.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}

            {filteredCategories.length === 0 && !loading && (
              <div className="text-sm text-gray-500">No categories found</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
