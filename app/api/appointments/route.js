import { NextResponse } from 'next/server';
export async function POST() {
  return NextResponse.json({
    error: 'Online storage is not configured. Email info@sunethriayurveda.org to request an appointment.'
  }, { status: 503 });
}
