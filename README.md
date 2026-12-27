# ShareDrop IO (Cloudflare Workers + D1 + R2)

1. npm install
2. npx wrangler login
3. npx wrangler d1 create sharedrop      (copy database_id into wrangler.jsonc)
4. npx wrangler r2 bucket create sharedrop-files
5. npx wrangler d1 execute sharedrop --remote --file=schema.sql
6. npm run build
7. npx wrangler deploy      (test on the workers.dev address, then add your domain)

Recommended: in the R2 bucket add a lifecycle rule that deletes objects after 4 days.
Contact messages: npx wrangler d1 execute sharedrop --remote --command "SELECT * FROM messages"
