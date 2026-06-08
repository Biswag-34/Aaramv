'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Clock3, MapPin, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { SearchSuggestion } from '@/lib/search/propertySearch';

const recentSearchesKey = 'aaramv:recent-searches';

function readRecentSearches() {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const parsed = JSON.parse(window.localStorage.getItem(recentSearchesKey) ?? '[]');
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === 'string').slice(0, 5) : [];
  } catch {
    return [];
  }
}

function saveRecentSearch(query: string) {
  const trimmed = query.trim();

  if (!trimmed || typeof window === 'undefined') {
    return;
  }

  const next = [trimmed, ...readRecentSearches().filter((item) => item.toLowerCase() !== trimmed.toLowerCase())].slice(
    0,
    5,
  );
  window.localStorage.setItem(recentSearchesKey, JSON.stringify(next));
}

export function HomeSearch() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    setRecentSearches(readRecentSearches());
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(async () => {
      try {
        const response = await fetch(`/api/search/suggestions?q=${encodeURIComponent(query)}&limit=6`, {
          signal: controller.signal,
        });
        const payload = (await response.json()) as { data?: SearchSuggestion[] };
        setSuggestions(payload.data ?? []);
      } catch {
        if (!controller.signal.aborted) {
          setSuggestions([]);
        }
      }
    }, 160);

    return () => {
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, [query]);

  function submitSearch(form: HTMLFormElement) {
    const formData = new FormData(form);
    const params = new URLSearchParams();

    for (const [key, value] of formData.entries()) {
      if (String(value).trim()) {
        params.set(key, String(value));
      }
    }

    saveRecentSearch(String(formData.get('q') ?? ''));
    setRecentSearches(readRecentSearches());
    router.push(`/listings${params.toString() ? `?${params.toString()}` : ''}`);
  }

  function goToSuggestion(suggestion: SearchSuggestion) {
    if (suggestion.type !== 'property') {
      saveRecentSearch(suggestion.value);
    }
    setRecentSearches(readRecentSearches());
    router.push(suggestion.href);
  }

  return (
    <div className="relative">
      <form
        className="mt-8 grid gap-3 rounded-[1.5rem] border border-white/16 bg-white/[0.1] p-3 backdrop-blur lg:grid-cols-[1fr_0.7fr_0.7fr_auto]"
        onSubmit={(event) => {
          event.preventDefault();
          submitSearch(event.currentTarget);
        }}
      >
        <div className="relative">
          <input
            name="q"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onFocus={() => setFocused(true)}
            className="min-h-12 w-full rounded-2xl border border-white/12 bg-white/90 px-4 text-sm font-semibold text-estate-ink outline-none"
            placeholder="Search locality, city, or property"
            autoComplete="off"
          />
        </div>
        <select
          name="propertyType"
          className="min-h-12 rounded-2xl border border-white/12 bg-white/90 px-4 text-sm font-semibold text-estate-ink outline-none"
          defaultValue=""
        >
          <option value="">Any type</option>
          <option value="apartment">Apartment</option>
          <option value="villa">Villa</option>
          <option value="plot">Plot</option>
          <option value="commercial">Commercial</option>
        </select>
        <select
          name="budget"
          className="min-h-12 rounded-2xl border border-white/12 bg-white/90 px-4 text-sm font-semibold text-estate-ink outline-none"
          defaultValue=""
        >
          <option value="">Any budget</option>
          <option value="7500000">Under Rs. 75 L</option>
          <option value="15000000">Under Rs. 1.5 Cr</option>
          <option value="30000000">Under Rs. 3 Cr</option>
        </select>
        <Button type="submit" className="min-h-12">
          <Search size={17} aria-hidden="true" />
          Search
        </Button>
      </form>

      {focused && (suggestions.length > 0 || recentSearches.length > 0) ? (
        <div
          className="absolute left-0 right-0 top-full z-30 mt-3 overflow-hidden rounded-[1.5rem] border border-estate-ink/10 bg-white text-estate-ink shadow-premium"
          onMouseLeave={() => setFocused(false)}
        >
          {suggestions.length > 0 ? (
            <div className="p-3">
              <p className="px-3 py-2 text-xs font-bold uppercase tracking-[0.2em] text-estate-bronze">
                Suggestions
              </p>
              {suggestions.map((suggestion) => (
                <button
                  key={`${suggestion.type}-${suggestion.value}`}
                  type="button"
                  className="flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left text-sm font-bold transition hover:bg-estate-mist"
                  onClick={() => goToSuggestion(suggestion)}
                >
                  <MapPin size={16} className="text-estate-bronze" aria-hidden="true" />
                  <span>
                    {suggestion.label}
                    <span className="ml-2 text-xs uppercase tracking-[0.16em] text-estate-slate">
                      {suggestion.type}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          ) : null}

          {recentSearches.length > 0 ? (
            <div className="border-t border-estate-ink/10 p-3">
              <p className="px-3 py-2 text-xs font-bold uppercase tracking-[0.2em] text-estate-bronze">
                Recent searches
              </p>
              <div className="flex flex-wrap gap-2 px-3 pb-2">
                {recentSearches.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className="inline-flex items-center gap-2 rounded-full bg-estate-mist px-3 py-2 text-xs font-bold text-estate-ink"
                    onClick={() => {
                      setQuery(item);
                      saveRecentSearch(item);
                      router.push(`/listings?q=${encodeURIComponent(item)}`);
                    }}
                  >
                    <Clock3 size={14} aria-hidden="true" />
                    {item}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
