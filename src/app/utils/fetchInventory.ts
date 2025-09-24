const baseUrl = "https://craft-crest-1191648a42bc.herokuapp.com/api";

export async function getInventory() {
  try {
    const response = await fetch(`${baseUrl}/inventory/`);
    if (!response.ok) {
      throw new Error("Failed to fetch inventory: " + response.status);
    }
    const result = await response.json();
    return result;
  } catch (error: any) {
    throw new Error(error.message ?? "Couldn't fetch inventory");
  }
}