# Deployment checklist

- Set `NODE_ENV=production` and a long random `JWT_SECRET`.
- Use a managed PostgreSQL database and restrict network access.
- Set `DATABASE_URL` and an exact `CLIENT_ORIGIN` allowlist.
- Run the SQL initialisation once and back up the database.
- Serve the frontend over HTTPS and set `VITE_API_URL` to the deployed API.
- Review rate limits, logging, backups, retention and incident handling.
- Provision admin/maintainer roles through a trusted operator; never expose role selection in public registration.
- Test registration, login, report submission, report listing and status changes before launch.
- Publish a privacy notice and moderation/contact process. Do not collect exact home addresses unless genuinely required.