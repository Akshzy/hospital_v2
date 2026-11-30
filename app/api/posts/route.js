import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const POSTS_FILE = path.join(process.cwd(), 'data', 'posts.json');

// Helper to read posts from file
function readPostsFromFile() {
  try {
    if (fs.existsSync(POSTS_FILE)) {
      const fileData = fs.readFileSync(POSTS_FILE, 'utf-8');
      return JSON.parse(fileData || '[]');
    }
  } catch (error) {
    console.error('Error reading posts file:', error);
  }
  return [];
}

export async function GET() {
  const posts = readPostsFromFile();
  return NextResponse.json({ success: true, posts }, { status: 200 });
}

export async function POST() {
  return NextResponse.json({ error: 'The public journal is read-only.' }, { status: 405 });
}

export async function DELETE() {
  return NextResponse.json({ error: 'The public journal is read-only.' }, { status: 405 });
}
