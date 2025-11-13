import { NextRequest, NextResponse } from "next/server";
import { MongoClient, ObjectId, ReadPreference } from "mongodb";

import type { Locale } from "../types";

const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

const db = client.db("awz_translations");

export async function GET(request: NextRequest) {
  const locale: Locale = request.nextUrl.searchParams.get("locale");
  const collection = db.collection(sanitizeTableName(locale), {
    readPreference: ReadPreference.PRIMARY,
    readConcern: { level: "majority" },
  });
  const documents = await collection.find({}).toArray();

  return new NextResponse(
    JSON.stringify({ success: true, translations: documents })
  );
}

export async function POST(request: NextRequest) {
  const { locale, data }: { locale: Locale; data: Record<string, unknown> } =
    await request.json();
  const collection = db.collection(sanitizeTableName(locale));
  const documents = await collection.insertOne(data);

  return new NextResponse(
    JSON.stringify({ success: true, translations: documents })
  );
}

export async function PATCH(request: NextRequest) {
  const {
    id,
    locale,
    translation,
  }: { id: any; locale: Locale; translation: any } = await request.json();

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

  const collection = db.collection(sanitizeTableName(locale));
  const filter = { _id: new ObjectId(idStr) };
  const update = { $set: { currentTranslation: translation } };

  // Optional: confirm the doc exists first (useful for debugging)

  const result = await collection.findOneAndUpdate(filter, update, {
    returnDocument: "after",
  });

  return NextResponse.json(result);
}

export async function DELETE(request: NextRequest) {
  const {
    id,
    locale,
  }: {
    id: any;
    locale: Locale;
  } = await request.json();

  if (!id) {
    return NextResponse.json({ error: "ID is required" });
  }

  const idStr = String(id).trim();
  if (!ObjectId.isValid(idStr)) {
    return NextResponse.json(
      { error: "Invalid MongoDB ObjectId" },
      { status: 400 }
    );
  }

  const collection = db.collection(sanitizeTableName(locale));
  const deletedDocument = collection.deleteOne({ _id: new ObjectId(idStr) });

  return new NextResponse(JSON.stringify({ success: true, documentId: id }));
}

const sanitizeTableName = (locale: Locale): string => {
  return `${locale}_translations`;
};
