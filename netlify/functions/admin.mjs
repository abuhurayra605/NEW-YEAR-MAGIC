import crypto from "node:crypto";

const OWNER = "abuhurayra605";
const REPO = "NEW-YEAR-MAGIC";
const BRANCH = "master";
const GALLERY = "assets/data/gallery.json";
const API = `https://api.github.com/repos/${OWNER}/${REPO}/contents/`;

const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      ...headers
    }
  });

function sign(value) {
  return crypto.createHmac("sha256", process.env.ADMIN_SESSION_SECRET)
    .update(value).digest("base64url");
}

function makeSession() {
  const payload = Buffer.from(JSON.stringify({
    exp: Date.now() + 8 * 60 * 60 * 1000
  })).toString("base64url");

  return `${payload}.${sign(payload)}`;
}

function validSession(request) {
  const cookieHeader = request.headers.get("cookie") || "";
  const match = cookieHeader.match(/(?:^|;\s*)admin_session=([^;]+)/);

  if (!match) return false;

  const [payload, signature] = match[1].split(".");
  if (!payload || !signature) return false;

  const expected = Buffer.from(sign(payload));
  const actual = Buffer.from(signature);

  if (expected.length !== actual.length ||
      !crypto.timingSafeEqual(expected, actual)) return false;

  try {
    return JSON.parse(
      Buffer.from(payload, "base64url").toString()
    ).exp > Date.now();
  } catch {
    return false;
  }
}

function cookie(value, maxAge) {
  return `admin_session=${value}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${maxAge}`;
}

async function github(path, options = {}) {
  const response = await fetch(API + path, {
    ...options,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      "X-GitHub-Api-Version": "2022-11-28",
      ...(options.headers || {})
    }
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.message || "GitHub request failed.");
    error.status = response.status;
    throw error;
  }

  return data;
}

async function readGallery() {
  try {
    const file = await github(`${GALLERY}?ref=${BRANCH}`);

    return {
      sha: file.sha,
      data: JSON.parse(
        Buffer.from(file.content, "base64").toString("utf8")
      )
    };
  } catch (error) {
    if (error.status === 404) {
      return { sha: null, data: { photos: [] } };
    }
    throw error;
  }
}

async function updateGallery(change) {
  for (let attempt = 0; attempt < 4; attempt++) {
    const gallery = await readGallery();
    const photos = Array.isArray(gallery.data.photos)
      ? gallery.data.photos
      : [];

    const updated = change([...photos]);

    try {
      const body = {
        message: "Update photo gallery",
        branch: BRANCH,
        content: Buffer.from(JSON.stringify({
          ...gallery.data,
          photos: updated
        }, null, 2)).toString("base64")
      };

      if (gallery.sha) body.sha = gallery.sha;

      await github(GALLERY, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });

      return;
    } catch (error) {
      if (error.status !== 409 && error.status !== 422) throw error;
      if (attempt === 3) throw error;
    }
  }
}

export default async (request) => {
  try {
    if (!process.env.GITHUB_TOKEN ||
        !process.env.ADMIN_PASSWORD ||
        !process.env.ADMIN_SESSION_SECRET) {
      return json({ error: "Backend configuration missing." }, 500);
    }

    if (request.method === "POST") {
      const body = await request.json().catch(() => ({}));

      if (body.action === "login") {
        const supplied = Buffer.from(String(body.password || ""));
        const correct = Buffer.from(process.env.ADMIN_PASSWORD);

        const match = supplied.length === correct.length &&
          crypto.timingSafeEqual(supplied, correct);

        if (!match) {
          return json({ error: "Incorrect password." }, 401);
        }

        return json(
          { success: true },
          200,
          { "Set-Cookie": cookie(makeSession(), 8 * 60 * 60) }
        );
      }

      if (body.action === "logout") {
        return json(
          { success: true },
          200,
          { "Set-Cookie": cookie("", 0) }
        );
      }

      if (!validSession(request)) {
        return json({ error: "Unauthorized." }, 401);
      }

      if (body.action === "upload") {
        const name = String(body.name || "photo")
          .replace(/[^a-zA-Z0-9._-]/g, "_");

        const mime = String(body.mime || "").toLowerCase();
        const allowed = {
          "image/jpeg": ".jpg",
          "image/png": ".png",
          "image/webp": ".webp",
          "image/gif": ".gif"
        };

        if (!allowed[mime]) {
          return json({ error: "Unsupported image type." }, 400);
        }

        const encoded = String(body.content || "");

        if (!/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)) {
          return json({ error: "Invalid image data." }, 400);
        }

        const bytes = Buffer.from(encoded, "base64");

        if (!bytes.length || bytes.length > 4 * 1024 * 1024) {
          return json({ error: "Image limit is 4 MB." }, 400);
        }

        const filename =
          `${Date.now()}-${crypto.randomBytes(4).toString("hex")}-${name.replace(/\.[^.]+$/, "")}${allowed[mime]}`;

        const path = `assets/photos/${filename}`;

        await github(path, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: `Upload gallery photo ${filename}`,
            branch: BRANCH,
            content: bytes.toString("base64")
          })
        });

        await updateGallery(photos => [
          ...photos,
          { name: filename, path, url: path }
        ]);

        return json({
          success: true,
          photo: { name: filename, path, url: path }
        });
      }

      if (body.action === "delete") {
        const path = String(body.path || "");

        if (!/^assets\/photos\/[a-zA-Z0-9._-]+$/.test(path)) {
          return json({ error: "Invalid photo path." }, 400);
        }

        const file = await github(`${path}?ref=${BRANCH}`);

        await github(path, {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: `Delete gallery photo ${path.split("/").pop()}`,
            branch: BRANCH,
            sha: file.sha
          })
        });

        await updateGallery(photos =>
          photos.filter(photo => photo.path !== path)
        );

        return json({ success: true });
      }

      return json({ error: "Unknown action." }, 400);
    }

    if (request.method === "GET") {
      if (!validSession(request)) {
        return json({ authenticated: false }, 401);
      }

      const gallery = await readGallery();

      return json({
        authenticated: true,
        photos: gallery.data.photos || []
      });
    }

    return json({ error: "Method not allowed." }, 405);

  } catch (error) {
    const status = error.status === 404 ? 404 : 500;

    return json({
      error: status === 404
        ? "Requested photo or gallery was not found."
        : "Server operation failed. Please try again."
    }, status);
  }
};
