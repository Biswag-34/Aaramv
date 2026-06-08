import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { dbConnect } from '@/lib/db';
import { getPropertyBySlug } from '@/lib/properties';
import { PropertyModel } from '@/models/Property';

export const dynamic = 'force-dynamic';

type PropertyRouteContext = {
  params: Promise<{ slug: string }>;
};

function isObjectId(value: string) {
  return mongoose.Types.ObjectId.isValid(value);
}

export async function GET(_request: Request, context: PropertyRouteContext) {
  const { slug } = await context.params;

  try {
    await dbConnect();
    const property = await PropertyModel.findOne({ slug, status: 'active' }).lean();

    if (!property) {
      return NextResponse.json({ error: 'Property not found.' }, { status: 404 });
    }

    return NextResponse.json({
      data: property,
      meta: {
        source: 'mongodb',
      },
    });
  } catch (error) {
    const property = getPropertyBySlug(slug);

    if (!property) {
      return NextResponse.json(
        {
          error: 'Property not found.',
          meta: {
            source: 'demo-fallback',
            message: error instanceof Error ? error.message : 'MongoDB is unavailable.',
          },
        },
        { status: 404 },
      );
    }

    return NextResponse.json({
      data: property,
      meta: {
        source: 'demo-fallback',
        message: error instanceof Error ? error.message : 'MongoDB is unavailable.',
      },
    });
  }
}

export async function PATCH(request: Request, context: PropertyRouteContext) {
  const { slug: id } = await context.params;

  if (!isObjectId(id)) {
    return NextResponse.json({ error: 'A valid MongoDB property id is required for PATCH.' }, { status: 422 });
  }

  try {
    await dbConnect();
    const body = (await request.json()) as Record<string, unknown>;
    const property = await PropertyModel.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    }).lean();

    if (!property) {
      return NextResponse.json({ error: 'Property not found.' }, { status: 404 });
    }

    return NextResponse.json({ data: property });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Unable to update property.',
      },
      { status: 400 },
    );
  }
}

export async function DELETE(_request: Request, context: PropertyRouteContext) {
  const { slug: id } = await context.params;

  if (!isObjectId(id)) {
    return NextResponse.json({ error: 'A valid MongoDB property id is required for DELETE.' }, { status: 422 });
  }

  try {
    await dbConnect();
    const property = await PropertyModel.findByIdAndDelete(id).lean();

    if (!property) {
      return NextResponse.json({ error: 'Property not found.' }, { status: 404 });
    }

    return NextResponse.json({
      data: property,
      meta: {
        deleted: true,
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Unable to delete property.',
      },
      { status: 400 },
    );
  }
}
