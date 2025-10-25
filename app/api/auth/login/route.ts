import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    const response = await fetch("https://dev-2llsnr0dmi1myelg.us.auth0.com/oauth/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        client_id: "zp98xjQlbIJ4P69XhififMt4coWYydpA",
        client_secret: "h8Lb469aHxqgsaWUyaCOfvYL6ExWVO3zi6w4dxfczOTdd5ROnZR61MVYEJqh1WQb",
        audience: "https://dev-2llsnr0dmi1myelg.us.auth0.com/api/v2/",
        grant_type: "http://auth0.com/oauth/grant-type/password-realm",
        realm: "Username-Password-Authentication",
        username: email,
        password: password,
      }),
    })

    if (!response.ok) {
      const errorData = await response.json()
      return NextResponse.json({ error: errorData.error_description || "Login failed" }, { status: response.status })
    }

    const data = await response.json()
    return NextResponse.json({ access_token: data.access_token })
  } catch (error) {
    console.error("Auth error:", error)
    return NextResponse.json({ error: "Authentication failed" }, { status: 500 })
  }
}
