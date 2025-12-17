import { NextResponse } from "next/server";

export const POST = async (req: Request) => {
  try {
    const body = await req.json();
    const { id, title, price, description, category, image } = body;

    const res = await fetch("https://fakestoreapi.com/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id,
        title,
        price,
        description,
        category,
        image,
      }),
    });

    if (!res.ok) {
      throw new Error("Failed to add product");
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error adding product:", error);
    return NextResponse.json(
      { error: "Failed to add product" },
      { status: 500 }
    );
  }
};
