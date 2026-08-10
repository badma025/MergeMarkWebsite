export async function getLatestRelease() {
  try {
    const res = await fetch("https://api.github.com/repos/badma025/MergeMark/releases/latest", {
      next: { revalidate: 3600 }, // Revalidate every hour
    });
    if (!res.ok) return null;
    return await res.json();
  } catch (e) {
    return null;
  }
}
