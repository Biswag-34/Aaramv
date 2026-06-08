import { NextResponse } from 'next/server';
import mongoose, { type SortOrder } from 'mongoose';
import { dbConnect } from '@/lib/db';
import { LeadModel } from '@/models/Lead';

export const dynamic = 'force-dynamic';

const allowedLeadStatuses = ['new', 'contacted', 'qualified', 'closed', 'lost'] as const;

function isAllowedLeadStatus(value: string): value is (typeof allowedLeadStatuses)[number] {
  return allowedLeadStatuses.includes(value as (typeof allowedLeadStatuses)[number]);
}

function getStringField(body: Record<string, unknown>, key: string) {
  const value = body[key];
  return typeof value === 'string' ? value.trim() : '';
}

function getPagination(searchParams: URLSearchParams) {
  const page = Math.max(Number(searchParams.get('page') ?? 1), 1);
  const limit = Math.min(Math.max(Number(searchParams.get('limit') ?? 50), 1), 100);
  return { page, limit, skip: (page - 1) * limit };
}

function buildLeadQuery(searchParams: URLSearchParams) {
  const query: Record<string, unknown> = {};
  const status = searchParams.get('status');
  const sourcePage = searchParams.get('sourcePage');
  const ctaType = searchParams.get('ctaType');
  const propertyType = searchParams.get('propertyType');
  const q = searchParams.get('q') || searchParams.get('search');

  if (status && isAllowedLeadStatus(status)) {
    query.status = status;
  }

  if (sourcePage) {
    query.sourcePage = sourcePage;
  }

  if (ctaType) {
    query.ctaType = ctaType;
  }

  if (propertyType) {
    query.propertyType = propertyType;
  }

  if (q) {
    query.$or = [
      { name: new RegExp(q, 'i') },
      { phone: new RegExp(q, 'i') },
      { email: new RegExp(q, 'i') },
      { preferredLocation: new RegExp(q, 'i') },
    ];
  }

  return query;
}

function getSort(searchParams: URLSearchParams): Record<string, SortOrder> {
  const sort = searchParams.get('sort');

  if (sort === 'oldest') {
    return { createdAt: 1 };
  }

  return { createdAt: -1 };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const { page, limit, skip } = getPagination(searchParams);

  try {
    await dbConnect();
    const query = buildLeadQuery(searchParams);
    const [leads, total] = await Promise.all([
      LeadModel.find(query).sort(getSort(searchParams)).skip(skip).limit(limit).lean(),
      LeadModel.countDocuments(query),
    ]);

    return NextResponse.json({
      data: leads,
      meta: {
        source: 'mongodb',
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        data: [],
        meta: {
          source: 'mongodb-unavailable',
          message: error instanceof Error ? error.message : 'MongoDB is unavailable.',
        },
      },
      { status: 503 },
    );
  }
}

export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = (await request.json()) as Record<string, unknown>;
    const name = getStringField(body, 'name');
    const phone = getStringField(body, 'phone');
    const propertyId = getStringField(body, 'propertyId');
    const status = getStringField(body, 'status');

    if (!name || !phone) {
      return NextResponse.json({ error: 'Name and phone are required.' }, { status: 422 });
    }

    if (propertyId && !mongoose.Types.ObjectId.isValid(propertyId)) {
      return NextResponse.json({ error: 'propertyId must be a valid MongoDB ObjectId.' }, { status: 422 });
    }

    const lead = await LeadModel.create({
      name,
      phone,
      email: getStringField(body, 'email'),
      requirementType: getStringField(body, 'requirementType') || 'property-enquiry',
      propertyId: propertyId || null,
      budget: getStringField(body, 'budget'),
      preferredLocation: getStringField(body, 'preferredLocation') || getStringField(body, 'location'),
      propertyType: getStringField(body, 'propertyType'),
      message: getStringField(body, 'message'),
      sourcePage: getStringField(body, 'sourcePage'),
      ctaType: getStringField(body, 'ctaType'),
      status: isAllowedLeadStatus(status) ? status : 'new',
    });

    return NextResponse.json({ data: lead }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Unable to create lead.',
      },
      { status: 400 },
    );
  }
}
