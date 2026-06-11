# Aaramv Project Data Schema

This website uses one project-first schema for listing cards, project detail pages, lead CTAs, API responses, and MongoDB seeding.

## Canonical Local Dataset

- `src/data/projects.json`
- Generated from `additional data/homznspace_10_project_master_extraction (1).xlsx`
- Enriched with local brochure PDF metadata from `additional data/*.pdf`
- Contains only the real extracted projects, not old demo listings.

## MongoDB Schema

- `src/models/Property.ts`
- Collection used by seed script: `properties`
- Model kept as `PropertyModel` for existing API compatibility, but the fields are project-level.

## Core Project Fields

- `title`, `slug`, `developerName`, `category`
- `listingType`, `propertyType`, `projectStatus`, `displayStatus`
- `city`, `locality`, `microMarket`, `address`
- `sourceUrl`, `pageDate`, `lastUpdated`, `views`, `commentCountShown`
- `reraNumber`, `reraApproved`, `verified`, `featured`, `premium`

## Project Scale And Pricing

- `configuration`, `unitSizeRange`, `minAreaSqft`, `maxAreaSqft`, `areaSqft`
- `price`, `minPrice`, `maxPrice`, `priceLabel`, `priceRangeSummary`
- `possessionStatus`, `landArea`, `unitCount`, `towerCount`, `floorStructure`
- `costComponents`, `extras`

## Extracted Project Detail

- `unitVariants`: unit or plot type, size range, price label, price basis
- `amenities`, `amenitiesSummary`
- `specifications`: section-wise construction/specification data
- `contentSections`: page summaries such as positioning, location highlights, concerns, builder snapshot
- `expertPositives`, `expertConcerns`, `builderSnapshot`, `builderTrackRecord`
- `notesConflicts`

## Media And Documents

- `image`, `heroImage`, `gallery`, `masterPlanImage`
- `assets`: extracted image/source links from workbook
- `pdfDocuments`: workbook PDF link-status rows
- `localBrochure`: local brochure filename, path, page count, extraction status, extracted text sample, highlights

## Website Advisory Fields

- `heroTagline`, `cpVerdict`, `idealFor`
- `specialPros`, `marketInsights`, `locationInsights`
- `floorPlans`, `paymentPlan`, `leadMagnets`, `visitWindows`
- `priceHistoryNote`, `searchText`, `tags`

## Seeding

Run `npm run db:seed` after setting `MONGODB_URI`.

The seed script deletes existing records in the `properties` collection and inserts the extracted project dataset.
