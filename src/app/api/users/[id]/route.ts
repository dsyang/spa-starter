import { NextResponse } from "next/server";

interface Params {
  params: Promise<{ id: string }>;
}

export async function GET(request: Request, { params }: Params) {
  const { id } = await params;

  // Example: Simulating fetching a user from a database
  const user = {
    id,
    name: `User ${id}`,
    email: `user${id}@example.com`,
    createdAt: new Date().toISOString(),
  };

  return NextResponse.json(user);
}

export async function PUT(request: Request, { params }: Params) {
  const { id } = await params;
  const body = await request.json();

  // Example: Simulating updating a user
  const updatedUser = {
    id,
    ...body,
    updatedAt: new Date().toISOString(),
  };

  return NextResponse.json(updatedUser);
}

export async function DELETE(request: Request, { params }: Params) {
  const { id } = await params;

  // Example: Simulating deleting a user
  return NextResponse.json({
    message: `User ${id} deleted successfully`,
    deletedAt: new Date().toISOString(),
  });
}
