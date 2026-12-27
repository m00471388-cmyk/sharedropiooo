import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { cf } from "@/lib/transfer.server";

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  subject: z.string().trim().min(2).max(120),
  message: z.string().trim().min(20).max(2000),
});

export const Route = createFileRoute("/api/public/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let payload: unknown;
        try {
          payload = await request.json();
        } catch {
          return Response.json({ error: "Invalid request body." }, { status: 400 });
        }

        const parsed = schema.safeParse(payload);
        if (!parsed.success) {
          return Response.json(
            { error: "Please check the form fields and try again." },
            { status: 400 },
          );
        }

        const { DB } = await cf();
        await DB.prepare("INSERT INTO messages (body) VALUES (?)").bind(JSON.stringify(parsed.data)).run();

        return Response.json({ ok: true });
      },
    },
  },
});
