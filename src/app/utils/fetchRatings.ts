const baseUrl = "https://craft-crest-1191648a42bc.herokuapp.com/api";

export async function getRatings() {
  try {
    const response = await fetch(`${baseUrl}/ratings/`);
    if (!response.ok) {
      throw new Error("Failed to fetch ratings: " + response.status);
    }
    const result = await response.json();
    return result;
  } catch (error: any) {
    throw new Error(error.message ?? "Couldn't fetch ratings");
  }
}