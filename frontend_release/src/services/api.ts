
const API_BASE_URL = "http://127.0.0.1:8000";

export async function apiRequest<T>(
  endpoint: string,
  method: "GET" | "POST" | "PUT" | "DELETE" = "GET",
  body?: unknown
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method,
    headers: {
      "Content-Type": "application/json",
    },
    ...(body !== undefined
      ? { body: JSON.stringify(body) }
      : {}),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.detail ?? `Request failed: ${response.status}`
    );
  }

  return data as T;
}



export async function checkBackend() {
  return apiRequest<{
    status: string;
    application: string;
  }>("/health");
}


export async function uploadImage(imageUri: string): Promise<string> {
  const formData = new FormData();

  const response = await fetch(imageUri);
  const blob = await response.blob();

  formData.append("file", blob, "wardrobe-image.jpg");

  const uploadResponse = await fetch(
    "http://127.0.0.1:8000/upload-image",
    {
      method: "POST",
      body: formData,
    }
  );

  if (!uploadResponse.ok) {
    throw new Error("Failed to upload image");
  }

  const data = await uploadResponse.json();
  console.log("BACKEND UPLOAD RESPONSE:", data);
  return data.image_url;
}
