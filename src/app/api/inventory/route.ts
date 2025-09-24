const baseUrl = process.env.BASE_URL  || "https://craft-crest-1191648a42bc.herokuapp.com/api";
export async function GET() {
  try {
    const response = await fetch(
      `${baseUrl}/inventory/`
    );
    const result = await response.json();
    return new Response(JSON.stringify(result), {
      status: 200,
    });
  } catch (error) {
    return new Response((error as Error).message, {
      status: 500,
    });
  }
}