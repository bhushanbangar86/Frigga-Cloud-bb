const assert = require("assert");
const http = require("http");
const mongoose = require("mongoose");
const User = require("../models/User");
const Complaint = require("../models/Complaint");
const { errorMiddleware } = require("../middleware/errorMiddleware");

async function runValidationTests() {
  const user = new User({
    name: "  Test User ",
    email: "  TEST@example.com ",
    password: "plain-text-phase-2-placeholder",
  });
  await user.validate();
  assert.strictEqual(user.name, "Test User");
  assert.strictEqual(user.email, "test@example.com");
  assert.strictEqual(user.role, "customer");

  await assert.rejects(
    new User({ name: "Test", email: "test@example.com", password: "12345678", role: "owner" }).validate(),
    (error) => error instanceof mongoose.Error.ValidationError,
  );

  await assert.rejects(
    new User({ email: "missing-name@example.com", password: "12345678" }).validate(),
    (error) => error instanceof mongoose.Error.ValidationError,
  );

  const userId = new mongoose.Types.ObjectId();
  const complaint = new Complaint({
    title: "  Test complaint ",
    description: "Test description",
    category: "Technical Issue",
    createdBy: userId,
  });
  await complaint.validate();
  assert.strictEqual(complaint.title, "Test complaint");
  assert.strictEqual(complaint.priority, "medium");
  assert.strictEqual(complaint.status, "pending");

  await assert.rejects(
    new Complaint({
      title: "Invalid",
      description: "Invalid priority",
      category: "Other",
      priority: "urgent",
      createdBy: userId,
    }).validate(),
    (error) => error instanceof mongoose.Error.ValidationError,
  );

  await assert.rejects(
    new Complaint({
      title: "Invalid",
      description: "Invalid status",
      category: "Other",
      status: "waiting",
      createdBy: userId,
    }).validate(),
    (error) => error instanceof mongoose.Error.ValidationError,
  );

  await assert.rejects(
    new Complaint({ category: "Other", createdBy: userId }).validate(),
    (error) => error instanceof mongoose.Error.ValidationError,
  );

  const userIndex = User.schema.indexes().find(([, options]) => options.unique);
  assert(userIndex, "User email unique index is not configured");

  console.log("Model validation tests passed.");
}

async function runRouteTests() {
  const { app } = require("../server");
  const server = app.listen(0);

  await new Promise((resolve) => server.once("listening", resolve));
  const port = server.address().port;

  async function get(path) {
    return new Promise((resolve, reject) => {
      http
        .get({ hostname: "127.0.0.1", port, path }, (response) => {
          let body = "";
          response.on("data", (chunk) => {
            body += chunk;
          });
          response.on("end", () => {
            resolve({ status: response.statusCode, body: JSON.parse(body) });
          });
        })
        .on("error", reject);
    });
  }

  try {
    const health = await get("/api/health");
    assert.strictEqual(health.status, 200);
    assert.deepStrictEqual(health.body, {
      success: true,
      message: "QuickFix API is running",
    });

    const missing = await get("/api/not-a-route");
    assert.strictEqual(missing.status, 404);
    assert.strictEqual(missing.body.success, false);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }

  console.log("Health and 404 route tests passed.");
}

function runErrorMiddlewareTests() {
  function captureError(error) {
    let statusCode;
    let body;
    errorMiddleware(error, {}, {
      status(value) {
        statusCode = value;
        return this;
      },
      json(value) {
        body = value;
      },
    }, () => {});
    return { statusCode, body };
  }

  const castResult = captureError({
    name: "CastError",
  });
  assert.strictEqual(castResult.statusCode, 400);
  assert.strictEqual(castResult.body.message, "Invalid MongoDB ObjectId");

  const duplicateResult = captureError({
    code: 11000,
    keyValue: { email: "test@example.com" },
  });
  assert.strictEqual(duplicateResult.statusCode, 409);
  assert.strictEqual(duplicateResult.body.message, "Duplicate value for email");

  console.log("Centralized error middleware tests passed.");
}

runValidationTests()
  .then(runRouteTests)
  .then(() => runErrorMiddlewareTests())
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
