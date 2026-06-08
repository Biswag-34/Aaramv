import type { Property } from '@/lib/properties';

export type SearchSuggestion = {
  label: string;
  value: string;
  type: 'city' | 'locality' | 'property' | 'keyword';
  href: string;
};

type RecommendationInput = {
  locality?: string;
  propertyType?: string;
  budget?: string;
  q?: string;
  excludeSlug?: string;
};

export function buildPropertySearchText(property: Pick<Property, 'title' | 'city' | 'locality' | 'description' | 'shortDescription' | 'configuration' | 'propertyType' | 'listingType' | 'amenities' | 'tags'>) {
  return [
    property.title,
    property.city,
    property.locality,
    property.description,
    property.shortDescription,
    property.configuration,
    property.propertyType,
    property.listingType,
    ...property.amenities,
    ...property.tags,
  ]
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

export function getSearchSuggestions(properties: Property[], query = '', limit = 8) {
  const normalized = query.trim().toLowerCase();
  const suggestions = new Map<string, SearchSuggestion>();

  function addSuggestion(suggestion: SearchSuggestion) {
    const key = `${suggestion.type}:${suggestion.value.toLowerCase()}`;
    if (!suggestions.has(key)) {
      suggestions.set(key, suggestion);
    }
  }

  for (const property of properties) {
    const searchText = property.searchText ?? buildPropertySearchText(property);
    const matchesQuery =
      !normalized ||
      searchText.includes(normalized) ||
      property.title.toLowerCase().includes(normalized) ||
      property.locality.toLowerCase().includes(normalized) ||
      property.city.toLowerCase().includes(normalized);

    if (!matchesQuery) {
      continue;
    }

    addSuggestion({
      label: property.title,
      value: property.title,
      type: 'property',
      href: `/property/${property.slug}`,
    });
    addSuggestion({
      label: property.locality,
      value: property.locality,
      type: 'locality',
      href: `/listings?locality=${encodeURIComponent(property.locality)}`,
    });
    addSuggestion({
      label: property.city,
      value: property.city,
      type: 'city',
      href: `/listings?city=${encodeURIComponent(property.city)}`,
    });
  }

  return Array.from(suggestions.values()).slice(0, limit);
}

export function getPopularLocations(properties: Property[], limit = 6) {
  const counts = new Map<string, { city: string; locality: string; count: number }>();

  for (const property of properties) {
    const key = `${property.city}:${property.locality}`;
    const current = counts.get(key);
    counts.set(key, {
      city: property.city,
      locality: property.locality,
      count: (current?.count ?? 0) + 1,
    });
  }

  return Array.from(counts.values())
    .sort((a, b) => b.count - a.count || a.locality.localeCompare(b.locality))
    .slice(0, limit);
}

export function getRecommendedProperties(properties: Property[], input: RecommendationInput, limit = 3) {
  const budget = Number(input.budget || 0);
  const query = input.q?.trim().toLowerCase() ?? '';

  return properties
    .filter((property) => property.slug !== input.excludeSlug)
    .map((property) => {
      let score = 0;
      const searchText = property.searchText ?? buildPropertySearchText(property);

      if (input.locality && property.locality.toLowerCase() === input.locality.toLowerCase()) {
        score += 45;
      }

      if (input.propertyType && property.propertyType === input.propertyType) {
        score += 30;
      }

      if (budget) {
        const delta = Math.abs(property.price - budget);
        const tolerance = Math.max(budget * 0.25, 1500000);
        score += Math.max(0, 25 - Math.round((delta / tolerance) * 25));
      }

      if (query && searchText.includes(query)) {
        score += 20;
      }

      if (property.verified) {
        score += 8;
      }

      if (property.featured) {
        score += 6;
      }

      return { property, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || b.property.price - a.property.price)
    .slice(0, limit)
    .map((item) => item.property);
}
