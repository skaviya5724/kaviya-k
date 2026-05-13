import { NextResponse } from "next/server";

const LOGIN_API =
  "https://sbstechnologies.in/cloud/mobile/login/check_user_login.php";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const res = await fetch(LOGIN_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: body.email,
        password: body.password,
      }),
    });

    const text = await res.text();
    console.log("SBS API RESPONSE:", text);

    const data = JSON.parse(text);

    return NextResponse.json(data);
  } catch (error) {
    console.log("LOGIN API ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Login API error",
      },
      { status: 500 }
    );
  }
}