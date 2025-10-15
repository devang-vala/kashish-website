import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Sample data - in real app this might come from a database
    const data = {
      message: "Hello World",
      status: "success",
      timestamp: new Date().toISOString()
    };

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}