# Car Insurance Starter v2

En mere komplet starterpakke til en bilforsikringsportal.

## Hvad den kan nu
- kunde-flow med formular og resultatside
- quote persistence i database
- lead persistence i database
- 3 mock-selskaber
- admin-login og dashboard
- Prisma + SQLite så du hurtigt kan køre den lokalt

## Hurtig start lokalt
1. Pak zip-filen ud
2. Åbn mappen i Terminal eller VS Code
3. Kopiér miljøfilen:
   ```bash
   cp .env.example .env
   ```
4. Installer pakker:
   ```bash
   npm install
   ```
5. Opret database og Prisma client:
   ```bash
   npm run prisma:generate
   npm run prisma:push
   npm run prisma:seed
   ```
6. Start siden:
   ```bash
   npm run dev
   ```
7. Åbn i browser:
   ```
   http://localhost:3000
   ```

## Sådan ser du admin
- Gå til `/admin/login`
- Standard password står i `.env.example`
- Demo password: `demo123`

## Sådan tester du flowet
1. Gå til forsiden
2. Klik på `Se kundeoplevelsen`
3. Udfyld formularen og klik `Se tilbud`
4. På resultatsiden kan du sende et demo-lead
5. Gå til admin og se quotes + leads gemt i databasen

## Upload/deploy så du kan se den online

### Nemeste måde: Vercel
1. Opret en konto hos Vercel
2. Upload projektet til GitHub
3. Importér repoet i Vercel
4. Sæt environment variables i Vercel:
   - `DATABASE_URL`
   - `ADMIN_PASSWORD`
   - `APP_URL`
5. Deploy

### Vigtigt om database
Denne demo bruger SQLite for at være nem lokalt.
Til rigtig online drift bør du skifte til Postgres eller Neon/Supabase.
Hvis du vil deploye rigtigt, så skift i `prisma/schema.prisma` fra `sqlite` til `postgresql` og sæt en hosted database op.

## Vigtige filer
- `app/api/quotes/car/route.ts` - quote endpoint
- `app/api/leads/route.ts` - lead endpoint
- `app/admin/page.tsx` - admin dashboard
- `lib/orchestrator.ts` - samler priser
- `lib/adapters/` - selskabsadaptere
- `prisma/schema.prisma` - database

## Næste oplagte version
- rigtig partneradapter
- rate limiting
- reCAPTCHA eller Turnstile
- bedre admin med filtre
- brugeroprettelse
- samtykke-tekster og compliance-logik
