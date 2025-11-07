import { NextRequest, NextResponse } from "next/server";
import { MongoClient, ObjectId } from "mongodb";

const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

const db = client.db("awz_translations");

export async function GET(request: NextRequest) {
  const collection = db.collection(`en_translations`);
  const documents = await collection.find({}).toArray();

  return new NextResponse(
    JSON.stringify({ success: true, translations: documents })
  );
}

export async function POST(request: NextRequest) {
  const { locale } = await request.json();
  const collection = db.collection(
    `${(locale ?? "en").toLowerCase()}_translations`
  );
  const documents = await collection.find({}).toArray();

  console.log(documents);

  return new NextResponse(
    JSON.stringify({ success: true, translations: documents })
  );
}

export async function PUT(request: NextRequest) {
  const { id, translation, locale } = await request.json();

  if (!id || typeof translation !== "string") {
    return NextResponse.json(
      { error: "id and translation are required" },
      { status: 400 }
    );
  }

  // id must be a 24-hex string (common case). Bail if not valid.
  const idStr = String(id).trim();
  if (!ObjectId.isValid(idStr)) {
    return NextResponse.json(
      { error: "Invalid MongoDB ObjectId" },
      { status: 400 }
    );
  }

  const collection = db.collection(
    `${(locale ?? "en").toLowerCase()}_translations`
  );
  const filter = { _id: new ObjectId(idStr) };
  const update = { $set: { currentTranslation: translation } };

  // Optional: confirm the doc exists first (useful for debugging)
  const existing = await collection.findOne(filter);
  if (!existing) {
    return NextResponse.json(
      { error: "Document not found for given _id" },
      { status: 404 }
    );
  }

  const result = await collection.updateOne(filter, update);

  // Helpful diagnostics
  const { matchedCount, modifiedCount, acknowledged } = result;

  console.log(result);

  return NextResponse.json({
    acknowledged,
    matchedCount,
    modifiedCount,
  });
}
