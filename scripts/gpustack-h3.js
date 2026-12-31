// GPUStack MiniMax-H3 talks OpenAI /v1/videos, not MiniMax /v2/video_generation.
// Duration is 4 to 15 seconds. Output is 768P or 2K; omitted resolution bills as 768P.
// Text-to-video requires a named aspect ratio. Width and height still set the canvas.
const H3_MIN_SECONDS = 4;
const H3_MAX_SECONDS = 15;
const H3_DEFAULT_SECONDS = 5;
const H3_DEFAULT_RESOLUTION = "768P";
const H3_DEFAULT_ASPECT_RATIO = "16:9";
const H3_ASPECT_RATIOS = ["21:9", "16:9", "4:3", "1:1", "3:4", "9:16"];

export const meta = {
  apiVersion: 1,
  key: "gpustack",
  name: "GPUStack",
  description: {
    en: "GPUStack MiniMax-H3 video generation with resolution billing",
    zh: "GPUStack MiniMax-H3 按分辨率计费的视频生成",
  },
  version: "1.0.1",
  author: { name: "GPUStack" },
  baseUrl: "http://10.128.5.61",
  models: ["MiniMax-H3"],
  fetchMode: "per_task",
  protocols: ["openai_video"],
  usageSchema: {
    seconds: {
      type: "number",
      unit: "second",
      description: { en: "Video generation unit price", zh: "视频生成单价" },
    },
    resolution: {
      enum: ["768P", "2K"],
      description: { en: "Output video resolution", zh: "输出视频分辨率" },
    },
  },
  usageExamples: [
    { label: "768P · 5s", facts: { seconds: 5, resolution: "768P" } },
    { label: "2K · 5s", facts: { seconds: 5, resolution: "2K" } },
  ],
};

function trimmed(value) {
  return String(value || "").trim();
}

function firstField(fields, name) {
  const values = (fields || {})[name] || [];
  if (values.length > 1) throw new Error(name + " must be provided once");
  return values[0];
}

function parseSeconds(value) {
  if (value === undefined || value === null || value === "") return H3_DEFAULT_SECONDS;
  const seconds = Number(value);
  if (!Number.isInteger(seconds) || seconds < H3_MIN_SECONDS || seconds > H3_MAX_SECONDS) {
    throw new Error("seconds must be an integer between " + H3_MIN_SECONDS + " and " + H3_MAX_SECONDS);
  }
  return seconds;
}

function parseResolution(req) {
  const metadata = req && req.metadata && typeof req.metadata === "object" && !Array.isArray(req.metadata) ? req.metadata : {};
  const raw = trimmed(req && (req.resolution || metadata.resolution || req.size || metadata.size));
  if (!raw) return H3_DEFAULT_RESOLUTION;
  const value = raw.toUpperCase().replace(/\s+/g, "");
  if (value === "768P" || value === "768" || value === "1344X768" || value === "768X1344" || value === "1280X720" || value === "720X1280") {
    return "768P";
  }
  if (value === "2K" || value === "2560X1440" || value === "1440X2560" || value === "2048X1080" || value === "1080X2048") {
    return "2K";
  }
  throw new Error("resolution must be 768P or 2K");
}

function metadataOf(req) {
  const metadata = req && req.metadata;
  return metadata && typeof metadata === "object" && !Array.isArray(metadata) ? metadata : {};
}

function hasVisualInput(req, ctx) {
  if (req && (req.input_reference || req.image || req.image_url)) return true;
  return ((ctx && ctx.files) || []).length > 0;
}

function parseAspectRatio(req, required) {
  const metadata = metadataOf(req);
  const raw = trimmed(req && (req.aspect_ratio || metadata.aspect_ratio || req.ratio || metadata.ratio));
  if (!raw) return required ? H3_DEFAULT_ASPECT_RATIO : "";
  const value = raw.replace(/\s+/g, "").toLowerCase();
  for (const ratio of H3_ASPECT_RATIOS) {
    if (value === ratio) return ratio;
  }
  throw new Error("aspect_ratio must be 21:9, 16:9, 4:3, 1:1, 3:4 or 9:16");
}

function canvasFor(resolution, aspectRatio) {
  const ratio = aspectRatio || H3_DEFAULT_ASPECT_RATIO;
  const shapes = resolution === "2K"
    ? { "21:9": [3360, 1440], "16:9": [2560, 1440], "4:3": [1920, 1440], "1:1": [1440, 1440], "3:4": [1440, 1920], "9:16": [1440, 2560] }
    : { "21:9": [1792, 768], "16:9": [1344, 768], "4:3": [1024, 768], "1:1": [768, 768], "3:4": [768, 1024], "9:16": [768, 1344] };
  const shape = shapes[ratio] || shapes[H3_DEFAULT_ASPECT_RATIO];
  const canvas = { width: String(shape[0]), height: String(shape[1]) };
  if (resolution !== "2K") canvas.short_edge = "768";
  return canvas;
}

function upstreamModel(ctx) {
  const name = trimmed(ctx.upstreamModel || ctx.model);
  if (name.toLowerCase() === "minimax-h3") return "minimax-h3";
  return name || "minimax-h3";
}

function requestFromBody(ctx) {
  if (!ctx.body || (ctx.body.kind !== "json" && ctx.body.kind !== "multipart")) {
    throw new Error("JSON or multipart body required");
  }
  if (ctx.body.kind === "json") {
    const req = ctx.body.value;
    if (!req || typeof req !== "object" || Array.isArray(req)) throw new Error("JSON object required");
    return Object.assign({}, req, { model: ctx.model });
  }
  const req = {};
  const fields = ctx.body.fields || {};
  for (const name of Object.keys(fields)) req[name] = firstField(fields, name);
  if (req.metadata !== undefined) {
    let parsed;
    try {
      parsed = JSON.parse(req.metadata);
    } catch (e) {
      throw new Error("metadata must be a JSON object string");
    }
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("metadata must be a JSON object string");
    req.metadata = parsed;
  }
  return Object.assign({}, req, { model: ctx.model });
}

export function buildSubmitRequest(ctx) {
  const req = ctx.requestBody || {};
  const prompt = trimmed(req.prompt);
  if (!prompt) throw new Error("field prompt is required");
  const seconds = parseSeconds(req.seconds === undefined ? req.duration : req.seconds);
  const resolution = parseResolution(req);
  const textToVideo = !hasVisualInput(req, ctx);
  const aspectRatio = parseAspectRatio(req, textToVideo);
  const canvas = canvasFor(resolution, aspectRatio || H3_DEFAULT_ASPECT_RATIO);
  const parts = [
    { name: "model", value: upstreamModel(ctx) },
    { name: "prompt", value: prompt },
    { name: "seconds", value: String(seconds) },
    { name: "width", value: canvas.width },
    { name: "height", value: canvas.height },
  ];
  if (aspectRatio) parts.push({ name: "aspect_ratio", value: aspectRatio });
  if (canvas.short_edge) parts.push({ name: "short_edge", value: canvas.short_edge });
  for (const file of ctx.files || []) {
    parts.push({ name: file.field, fileRef: file.ref, filename: file.filename });
  }
  return {
    url: ctx.baseUrl + "/v1/videos",
    method: "POST",
    headers: { Authorization: "Bearer " + ctx.apiKey },
    bodyType: "multipart",
    parts: parts,
  };
}

export function parseSubmitResponse(ctx, resp) {
  const body = resp.body || {};
  const taskId = body.id || body.task_id;
  if (!taskId) throw new Error("task_id is empty");
  return { taskId: taskId, taskData: body };
}

export function extractUsage(ctx) {
  const req = ctx.requestBody || {};
  return {
    seconds: parseSeconds(req.seconds === undefined ? req.duration : req.seconds),
    resolution: parseResolution(req),
  };
}

export function extractUsageOnComplete(_task, _taskResult, body) {
  const facts = {};
  const seconds = Number((body || {}).duration_s || (body || {}).seconds || 0);
  if (Number.isInteger(seconds) && seconds >= H3_MIN_SECONDS && seconds <= H3_MAX_SECONDS) facts.seconds = seconds;
  const size = trimmed((body || {}).size || (body || {}).resolution);
  if (size) {
    try {
      facts.resolution = parseResolution({ size: size });
    } catch (e) {
      // Keep the reserved resolution when the upstream size is not a billed tier.
    }
  }
  return Object.keys(facts).length ? facts : null;
}

export function buildQueryRequest(ctx) {
  return {
    url: ctx.baseUrl + "/v1/videos/" + encodeURIComponent(ctx.taskId),
    method: "GET",
    headers: { Authorization: "Bearer " + ctx.apiKey },
  };
}

export function parseTaskResult(ctx, body) {
  const statuses = {
    queued: "QUEUED",
    pending: "QUEUED",
    processing: "IN_PROGRESS",
    in_progress: "IN_PROGRESS",
    running: "IN_PROGRESS",
    completed: "SUCCESS",
    succeeded: "SUCCESS",
    failed: "FAILURE",
    cancelled: "FAILURE",
    canceled: "FAILURE",
  };
  const mapped = statuses[String((body || {}).status || "").toLowerCase()];
  const result = { status: mapped || "UNKNOWN" };
  if (!mapped) result.reason = "unrecognized status: " + String((body || {}).status || "");
  const progress = Number((body || {}).progress);
  if (Number.isFinite(progress) && progress > 0 && progress < 100) result.progress = progress + "%";
  const error = (body || {}).error;
  if (error && error.message) {
    result.status = "FAILURE";
    result.reason = error.message;
  } else if (result.status === "FAILURE") {
    result.reason = "task failed";
  }
  return result;
}

export function listArtifacts(task) {
  return task.status === "SUCCESS" ? [{ key: "video", type: "video", mimeType: "video/mp4" }] : [];
}

export function buildContentRequest(ctx) {
  if (ctx.artifactKey !== "video") throw new Error("artifact_not_found");
  return {
    url: ctx.baseUrl + "/v1/videos/" + encodeURIComponent(ctx.upstreamTaskId) + "/content",
    method: ctx.clientRequest.method,
    headers: { Authorization: "Bearer " + ctx.apiKey },
  };
}

export const protocols = {
  openai_video: {
    decodeRequest: function (ctx) {
      const req = requestFromBody(ctx);
      const prompt = trimmed(req.prompt);
      if (!prompt) throw new Error("field prompt is required");
      parseSeconds(req.seconds === undefined ? req.duration : req.seconds);
      parseResolution(req);
      const image = hasVisualInput(req, ctx);
      parseAspectRatio(req, !image);
      return {
        kind: "submit",
        model: ctx.model,
        action: image ? "image_to_video" : "text_to_video",
        requestBody: req,
      };
    },
    render: function (ctx, task) {
      if (task.data && typeof task.data === "object" && !Array.isArray(task.data)) return task.data;
      const statuses = { NOT_START: "queued", SUBMITTED: "queued", QUEUED: "queued", IN_PROGRESS: "in_progress", SUCCESS: "completed", FAILURE: "failed" };
      return {
        id: task.task_id,
        object: "video",
        model: (task.properties || {}).origin_model_name || "",
        status: statuses[task.status] || "unknown",
        progress: Number(String(task.progress || "0").replace("%", "")),
        created_at: Number(task.created_at || 0),
      };
    },
  },
};
