export async function GET(request) {
  const apiKey = process.env.API_NINJAS_KEY;
  const apiUrl = process.env.API_NINJAS_URL;
  const query = request.nextUrl.searchParams.get("query")?.trim();

  if (!query) {
    return Response.json(
      { events: [], error: "A query search parameter is required." },
      { status: 400 }
    );
  }

  if (!apiKey || apiKey === "your_api_key_here") {
    return Response.json(
      { events: [], error: "API key is not configured." },
      { status: 500 }
    );
  }

  if (!apiUrl) {
    return Response.json(
      { events: [], error: "API URL is not configured." },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(`${apiUrl}?name=${encodeURIComponent(query)}`, {
      headers: {
        "X-Api-Key": apiKey,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return Response.json(
        { events: [], error: "Historical figures could not be loaded." },
        { status: response.status }
      );
    }

    const events = await response.json();

    return Response.json({
      events: Array.isArray(events) ? events : [],
      error: null,
    });
  } catch (error) {
    console.error("History API request failed:", error);

    return Response.json(
      { events: [], error: "History service is temporarily unavailable." },
      { status: 502 }
    );
  }
}
