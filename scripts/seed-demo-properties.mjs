import fs from 'node:fs';
import path from 'node:path';
import mongoose from 'mongoose';

function loadEnvFile(filename) {
  const filePath = path.join(process.cwd(), filename);

  if (!fs.existsSync(filePath)) {
    return;
  }

  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);

  for (const line of lines) {
    const trimmed = line.trim();

    if (!trimmed || trimmed.startsWith('#') || !trimmed.includes('=')) {
      continue;
    }

    const [key, ...valueParts] = trimmed.split('=');
    process.env[key] ??= valueParts.join('=').replace(/^["']|["']$/g, '');
  }
}

loadEnvFile('.env.local');
loadEnvFile('.env');

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error('MONGODB_URI is missing. Add it to .env.local before running npm run db:seed.');
}

const projectsPath = path.join(process.cwd(), 'src', 'data', 'projects.json');
const projects = JSON.parse(fs.readFileSync(projectsPath, 'utf8'));

const image = (url, alt, type = 'image', note = '') => ({
  url,
  alt,
  type,
  note,
  publicId: '',
  blurData: '',
});

function normalizeStatus() {
  return 'active';
}

function buildSearchText(project) {
  return [
    project.title,
    project.developerName,
    project.city,
    project.locality,
    project.microMarket,
    project.description,
    project.shortDescription,
    project.configuration,
    project.propertyType,
    project.listingType,
    project.category,
    ...(project.amenities ?? []),
    ...(project.tags ?? []),
  ]
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

const now = new Date();

const docs = projects.map((project) => {
  const hero = image(project.image, `${project.title} main elevation`);
  const masterPlan = project.masterPlanImage
    ? image(project.masterPlanImage, `${project.title} master plan`, 'master-plan')
    : null;
  const gallery = [hero, masterPlan].filter(Boolean);

  return {
    ...project,
    status: normalizeStatus(project),
    displayStatus: project.displayStatus || project.status || project.possessionStatus,
    heroImage: hero,
    images: gallery,
    gallery,
    media: gallery,
    brochureUrl: project.localBrochure?.relativePath ?? '',
    seoTitle: `${project.title} by ${project.developerName}`,
    seoDescription: project.shortDescription,
    seoKeywords: project.tags,
    canonicalUrl: `/property/${project.slug}`,
    searchText: project.searchText || buildSearchText(project),
    embedding: [],
    createdAt: now,
    updatedAt: now,
  };
});

await mongoose.connect(uri, { bufferCommands: false });
const collection = mongoose.connection.collection('properties');

await collection.deleteMany({});

if (docs.length > 0) {
  await collection.insertMany(docs, { ordered: false });
}

await mongoose.disconnect();

console.log(`Seed complete: replaced collection with ${docs.length} extracted project records.`);
