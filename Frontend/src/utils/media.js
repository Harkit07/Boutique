export function isVideoMedia(fileOrUrl) {
  if (!fileOrUrl) return false;

  if (typeof fileOrUrl === "object") {
    if (
      fileOrUrl.mediaType === "video" ||
      fileOrUrl.resource_type === "video"
    ) {
      return true;
    }
    const url = fileOrUrl.url || "";
    return (
      /\.(mp4|webm|mov|m4v|ogg)(\?.*)?$/i.test(url) ||
      url.includes("/video/upload/")
    );
  }

  const url = String(fileOrUrl);
  return (
    /\.(mp4|webm|mov|m4v|ogg)(\?.*)?$/i.test(url) ||
    url.includes("/video/upload/")
  );
}

export function getMediaPoster(fileOrUrl) {
  const url = typeof fileOrUrl === "object" ? fileOrUrl?.url : fileOrUrl;
  if (!url || !isVideoMedia(fileOrUrl)) return undefined;

  // Cloudinary video thumbnail trick: replace extension with .jpg
  if (url.includes("/video/upload/")) {
    return url.replace(/\.(mp4|webm|mov|m4v|ogg)(\?.*)?$/i, ".jpg");
  }
  return undefined;
}
