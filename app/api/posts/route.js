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

export async function POST(request) {
  try {
    const body = await request.json();
    const { title, subheading, category, content, password } = body;

    // Simple passcode check for security
    if (password !== 'sunethri123') {
      return NextResponse.json({ error: 'Unauthorized: Invalid administrative password.' }, { status: 401 });
    }

    if (!title || !subheading || !category || !content) {
      return NextResponse.json({ error: 'Missing required blog post fields.' }, { status: 400 });
    }

    const posts = readPostsFromFile();

    const newPost = {
      id: `post-${Date.now()}`,
      title,
      subheading,
      category,
      content,
      date: new Date().toISOString().split('T')[0]
    };

    posts.unshift(newPost); // Add new post to the top of the list

    let savedLocally = false;
    try {
      const dirPath = path.dirname(POSTS_FILE);
      if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
      }
      fs.writeFileSync(POSTS_FILE, JSON.stringify(posts, null, 2));
      savedLocally = true;
    } catch (error) {
      console.warn('Unable to persist posts to local file (expected on stateless hosting like Vercel):', error.message);
    }

    return NextResponse.json({
      success: true,
      message: 'Blog post published successfully.',
      post: newPost,
      persisted: savedLocally
    }, { status: 201 });

  } catch (error) {
    console.error('API Error in blog publication:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
