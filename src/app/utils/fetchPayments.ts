const baseUrl = "https://craft-crest-1191648a42bc.herokuapp.com/api";

export async function getPayments() {
  try {
    const response = await fetch(`${baseUrl}/payments/`);
    if (!response.ok) {
      throw new Error("Failed to fetch payments: " + response.status);
    }
    const result = await response.json();
    return result;
  } catch (error: any) {
    throw new Error(error.message ?? "Couldn't fetch payments");
  }
}