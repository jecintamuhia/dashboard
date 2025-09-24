const baseUrl = "https://craft-crest-1191648a42bc.herokuapp.com/api";

export async function getUsers() {
  try {
    const response = await fetch(`${baseUrl}/users/`);
    if (!response.ok) {
      throw new Error("Failed to fetch users: " + response.status);
    }
    const result = await response.json();
    return result;
  } catch (error: any) {
    throw new Error(error.message ?? "Couldn't fetch users");
  }
}