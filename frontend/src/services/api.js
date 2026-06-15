const DEFAULT_HEADERS = {
  Accept: "application/json",
};

async function parseJsonResponse(response) {
  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    return response.json();
  }
  return null;
}

async function request(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      ...DEFAULT_HEADERS,
      ...(options.headers || {}),
    },
  });

  const data = await parseJsonResponse(response);

  if (!response.ok) {
    const message = data?.detail || "Something went wrong while calling the API.";
    throw new Error(message);
  }

  return data;
}

export async function uploadResume(file) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch("/api/upload-resume", {
    method: "POST",
    body: formData,
  });

  const data = await parseJsonResponse(response);
  if (!response.ok) {
    const message = data?.detail || "Resume upload failed.";
    throw new Error(message);
  }

  return data;
}

export async function fetchRankedCandidates(jobId) {
  return request(`/api/v1/jobs/${jobId}/ranked-candidates`);
}
