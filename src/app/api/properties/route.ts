import { NextResponse } from 'next/server';
import type { SortOrder } from 'mongoose';
import { dbConnect } from '@/lib/db';
import { properties as demoProperties, type Property } from '@/lib/properties';
import { PropertyModel } from '@/models/Property';

export const dynamic = 'force-dynamic';

const allowedPropertyTypes = ['apartment', 'villa', 'plot', 'commercial'];
const allowedListingTypes = ['buy', 'rent', 'new-launch'];
const allowedStatuses = ['active', 'inactive', 'sold', 'rented'] as const;

function isAllowedStatus(value: string): value is (typeof allowedStatuses)[number] {
  return allowedStatuses.includes(value as (typeof allowedStatuses)[number]);
}

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function getNumber(searchParams: URLSearchParams, keys: string[]) {
  for (const key of keys) {
    const value = Number(searchParams.get(key));

    if (Number.isFinite(value) && value > 0) {
      return value;
    }
  }

  return 0;
}

function getBoolean(searchParams: URLSearchParams, key: string) {
  const value = searchParams.get(key);
  return value === 'true' || value === '1' || value === 'yes';
}

function getPagination(searchParams: URLSearchParams) {
  const page = Math.max(Number(searchParams.get('page') ?? 1), 1);
  const limit = Math.min(Math.max(Number(searchParams.get('limit') ?? 12), 1), 48);
  return { page, limit, skip: (page - 1) * limit };
}

function buildPropertyQuery(searchParams: URLSearchParams) {
  const query: Record<string, unknown> = { status: 'active' };
  const q = searchParams.get('q') || searchParams.get('search') || searchParams.get('keyword');
  const city = searchParams.get('city');
  const locality = searchParams.get('locality');
  const propertyType = searchParams.get('propertyType');
  const listingType = searchParams.get('listingType');
  const configuration = searchParams.get('configuration') || searchParams.get('bhk');
  const possessionStatus = searchParams.get('possessionStatus') || searchParams.get('possession');
  const furnishing = searchParams.get('furnishing') || searchParams.get('furnishingStatus');
  const amenities = searchParams.getAll('amenities').flatMap((value) => value.split(','));
  const minPrice = getNumber(searchParams, ['minPrice', 'budgetMin']);
  const maxPrice = getNumber(searchParams, ['maxPrice', 'budgetMax', 'budget']);
  const minArea = getNumber(searchParams, ['minArea', 'areaMin']);
  const maxArea = getNumber(searchParams, ['maxArea', 'areaMax']);

  if (q) {
    query.$text = { $search: q };
  }

  if (city) {
    query.city = new RegExp(escapeRegex(city), 'i');
  }

  if (locality) {
    query.locality = new RegExp(escapeRegex(locality), 'i');
  }

  if (propertyType && allowedPropertyTypes.includes(propertyType)) {
    query.propertyType = propertyType;
  }

  if (listingType && allowedListingTypes.includes(listingType)) {
    query.listingType = listingType;
  }

  if (configuration) {
    query.configuration = new RegExp(escapeRegex(configuration), 'i');
  }

  if (possessionStatus) {
    query.possessionStatus = new RegExp(escapeRegex(possessionStatus), 'i');
  }

  if (furnishing) {
    query.furnishing = new RegExp(escapeRegex(furnishing), 'i');
  }

  if (amenities.length > 0 && amenities.some(Boolean)) {
    query.amenities = { $all: amenities.filter(Boolean).map((amenity) => new RegExp(escapeRegex(amenity), 'i')) };
  }

  if (minPrice || maxPrice) {
    query.price = {
      ...(minPrice ? { $gte: minPrice } : {}),
      ...(maxPrice ? { $lte: maxPrice } : {}),
    };
  }

  if (minArea || maxArea) {
    query.areaSqft = {
      ...(minArea ? { $gte: minArea } : {}),
      ...(maxArea ? { $lte: maxArea } : {}),
    };
  }

  if (getBoolean(searchParams, 'rera') || getBoolean(searchParams, 'reraApproved')) {
    query.reraApproved = true;
  }

  if (getBoolean(searchParams, 'featured')) {
    query.featured = true;
  }

  if (getBoolean(searchParams, 'verified')) {
    query.verified = true;
  }

  return query;
}

function getSort(searchParams: URLSearchParams): Record<string, SortOrder> {
  const sort = searchParams.get('sort');

  if (sort === 'price-asc') {
    return { price: 1 };
  }

  if (sort === 'price-desc') {
    return { price: -1 };
  }

  if (sort === 'area-asc') {
    return { areaSqft: 1 };
  }

  if (sort === 'area-desc') {
    return { areaSqft: -1 };
  }

  if (sort === 'newest') {
    return { createdAt: -1 };
  }

  return { featured: -1, verified: -1, createdAt: -1 };
}

function sortDemoProperties(items: Property[], sort: string | null) {
  const sortable = [...items];

  if (sort === 'price-asc') {
    return sortable.sort((a, b) => a.price - b.price);
  }

  if (sort === 'price-desc') {
    return sortable.sort((a, b) => b.price - a.price);
  }

  if (sort === 'area-asc') {
    return sortable.sort((a, b) => a.areaSqft - b.areaSqft);
  }

  if (sort === 'area-desc') {
    return sortable.sort((a, b) => b.areaSqft - a.areaSqft);
  }

  return sortable.sort((a, b) => Number(b.featured) - Number(a.featured) || Number(b.verified) - Number(a.verified));
}

function filterDemoProperties(searchParams: URLSearchParams) {
  const q = (searchParams.get('q') || searchParams.get('search') || searchParams.get('keyword') || '').toLowerCase();
  const city = (searchParams.get('city') || '').toLowerCase();
  const locality = (searchParams.get('locality') || '').toLowerCase();
  const propertyType = searchParams.get('propertyType');
  const listingType = searchParams.get('listingType');
  const configuration = (searchParams.get('configuration') || searchParams.get('bhk') || '').toLowerCase();
  const possessionStatus = (searchParams.get('possessionStatus') || searchParams.get('possession') || '').toLowerCase();
  const furnishing = (searchParams.get('furnishing') || searchParams.get('furnishingStatus') || '').toLowerCase();
  const amenities = searchParams
    .getAll('amenities')
    .flatMap((value) => value.split(','))
    .filter(Boolean)
    .map((amenity) => amenity.toLowerCase());
  const minPrice = getNumber(searchParams, ['minPrice', 'budgetMin']);
  const maxPrice = getNumber(searchParams, ['maxPrice', 'budgetMax', 'budget']);
  const minArea = getNumber(searchParams, ['minArea', 'areaMin']);
  const maxArea = getNumber(searchParams, ['maxArea', 'areaMax']);

  return demoProperties.filter((property) => {
    const haystack = [
      property.title,
      property.city,
      property.locality,
      property.description,
      property.shortDescription,
      property.configuration,
      property.searchText ?? '',
      ...property.tags,
    ]
      .join(' ')
      .toLowerCase();

    return (
      (!q || haystack.includes(q)) &&
      (!city || property.city.toLowerCase().includes(city)) &&
      (!locality || property.locality.toLowerCase().includes(locality)) &&
      (!propertyType || property.propertyType === propertyType) &&
      (!listingType || property.listingType === listingType) &&
      (!configuration || property.configuration.toLowerCase().includes(configuration)) &&
      (!possessionStatus || property.possessionStatus.toLowerCase().includes(possessionStatus)) &&
      (!furnishing || property.furnishing.toLowerCase().includes(furnishing)) &&
      (!minPrice || property.price >= minPrice) &&
      (!maxPrice || property.price <= maxPrice) &&
      (!minArea || property.areaSqft >= minArea) &&
      (!maxArea || property.areaSqft <= maxArea) &&
      (!getBoolean(searchParams, 'rera') || property.reraApproved) &&
      (!getBoolean(searchParams, 'reraApproved') || property.reraApproved) &&
      (!getBoolean(searchParams, 'featured') || property.featured) &&
      (!getBoolean(searchParams, 'verified') || property.verified) &&
      (amenities.length === 0 ||
        amenities.every((amenity) => property.amenities.some((item) => item.toLowerCase().includes(amenity))))
    );
  });
}

function propertyCreatePayload(body: Record<string, unknown>) {
  const status = typeof body.status === 'string' && isAllowedStatus(body.status) ? body.status : 'active';

  return {
    ...body,
    status,
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const { page, limit, skip } = getPagination(searchParams);

  try {
    await dbConnect();
    const query = buildPropertyQuery(searchParams);
    const [items, total] = await Promise.all([
      PropertyModel.find(query).sort(getSort(searchParams)).skip(skip).limit(limit).lean(),
      PropertyModel.countDocuments(query),
    ]);

    return NextResponse.json({
      data: items,
      meta: {
        source: 'mongodb',
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    const filtered = sortDemoProperties(filterDemoProperties(searchParams), searchParams.get('sort'));
    const paged = filtered.slice(skip, skip + limit);

    return NextResponse.json(
      {
        data: paged,
        meta: {
          source: 'demo-fallback',
          page,
          limit,
          total: filtered.length,
          totalPages: Math.ceil(filtered.length / limit),
          message: error instanceof Error ? error.message : 'MongoDB is unavailable.',
        },
      },
      { status: 200 },
    );
  }
}

export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = (await request.json()) as Record<string, unknown>;
    const property = await PropertyModel.create(propertyCreatePayload(body));

    return NextResponse.json({ data: property }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Unable to create property.',
      },
      { status: 400 },
    );
  }
}
