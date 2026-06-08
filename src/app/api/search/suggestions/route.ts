import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import { properties as demoProperties, type Property } from '@/lib/properties';
import { getPopularLocations, getSearchSuggestions } from '@/lib/search/propertySearch';
import { PropertyModel } from '@/models/Property';

export const dynamic = 'force-dynamic';

type SuggestionProperty = Pick<
  Property,
  | 'slug'
  | 'title'
  | 'city'
  | 'locality'
  | 'description'
  | 'shortDescription'
  | 'configuration'
  | 'propertyType'
  | 'listingType'
  | 'amenities'
  | 'tags'
  | 'searchText'
>;

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q') ?? '';
  const limit = Math.min(Math.max(Number(searchParams.get('limit') ?? 8), 1), 12);

  try {
    await dbConnect();
    const regex = new RegExp(escapeRegex(q), 'i');
    const mongoProperties = await PropertyModel.find(
      q
        ? {
            status: 'active',
            $or: [{ title: regex }, { city: regex }, { locality: regex }, { searchText: regex }],
          }
        : { status: 'active' },
    )
      .select('slug title city locality description shortDescription configuration propertyType listingType amenities tags searchText')
      .limit(30)
      .lean<SuggestionProperty[]>();

    return NextResponse.json({
      data: getSearchSuggestions(mongoProperties as Property[], q, limit),
      popularLocations: getPopularLocations(mongoProperties as Property[], 6),
      meta: {
        source: 'mongodb',
      },
    });
  } catch (error) {
    return NextResponse.json({
      data: getSearchSuggestions(demoProperties, q, limit),
      popularLocations: getPopularLocations(demoProperties, 6),
      meta: {
        source: 'demo-fallback',
        message: error instanceof Error ? error.message : 'MongoDB is unavailable.',
      },
    });
  }
}
