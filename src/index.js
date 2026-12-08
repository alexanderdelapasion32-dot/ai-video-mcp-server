
import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

function createServer() {
  const server = new McpServer({
    name: "ai-video-mcp-server",
    version: "1.0.0"
  });

  server.registerTool(
    "prepare_video_prompt",
    {
      description: "Prepare cinematic AI video prompts",
      inputSchema: z.object({
        prompt: z.string(),
        style: z.enum([
          "cinematic",
          "2d-animation",
          "3d-animation",
          "documentary"
        ]).default("cinematic"),
        aspect_ratio: z.enum([
          "16:9",
          "9:16",
          "1:1"
        ]).default("16:9")
      })
    },
    async ({ prompt, style, aspect_ratio }) => ({
      content: [{
        type: "text",
        text: `VIDEO PROMPT

Style: ${style}
Aspect ratio: ${aspect_ratio}

${prompt}

Requirements:
- Smooth animation
- Cinematic lighting
- Consistent characters
- Professional camera movement
- Detailed environment`
      }]
    })
  );

  return server;
}

const handler = createMcpHandler(createServer);

export default {
  fetch(request, env, ctx) {
    return handler(request, env, ctx);
  }
};
