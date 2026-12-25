import { NextResponse } from "next/server";

export const dynamic = "force-static";

const OPENAPI_SPEC = {
  openapi: "3.1.0",
  info: {
    title: "Kohinoor Group Pune API",
    version: "1.0.0",
    description:
      "Public enquiry submission, agent Markdown content negotiation, and health endpoints for Kohinoor Group Pune (kohinoor.group).",
  },
  servers: [{ url: "https://kohinoor.group" }],
  paths: {
    "/api/enquiry": {
      post: {
        summary: "Submit a project enquiry or site visit request",
        operationId: "submitEnquiry",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["name", "phone", "project"],
                properties: {
                  name: { type: "string", minLength: 2, maxLength: 100 },
                  phone: { type: "string", minLength: 8, maxLength: 24 },
                  email: { type: "string", format: "email" },
                  project: { type: "string", maxLength: 120 },
                  visitDate: { type: "string", maxLength: 32 },
                },
              },
            },
          },
        },
        responses: {
          "201": { description: "Enquiry accepted and referenceId issued" },
          "400": { description: "Validation error" },
          "429": { description: "Rate limit exceeded" },
        },
      },
    },
    "/api/markdown": {
      get: {
        summary: "Retrieve Markdown representation for a site path",
        operationId: "getMarkdownPage",
        parameters: [
          {
            name: "path",
            in: "query",
            required: false,
            schema: { type: "string", default: "/" },
          },
        ],
        responses: {
          "200": { description: "Markdown document (text/markdown)" },
          "404": { description: "Path not found" },
        },
      },
    },
    "/api/health": {
      get: {
        summary: "Service health status",
        operationId: "getHealth",
        responses: {
          "200": { description: "Healthy" },
        },
      },
    },
  },
};

export function GET() {
  return NextResponse.json(OPENAPI_SPEC, {
    status: 200,
    headers: {
      "Content-Type": "application/openapi+json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
