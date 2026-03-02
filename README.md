# CryptoGo

Aplikacja kryptowalutowa zbudowana w Next.js.

## Stack technologiczny

### Framework & Język
- **Next.js 14** – framework React z App Router
- **React 18** – biblioteka UI
- **TypeScript** – typowanie statyczne

### Stylowanie
- **Tailwind CSS** – utility-first CSS framework
- **PostCSS** – przetwarzanie CSS

### Autentykacja & Tematy
- **NextAuth.js** – uwierzytelnianie (credentials, OAuth)
- **next-themes** – obsługa trybu jasnego/ciemnego

### Animacje & UI
- **Framer Motion** – animacje
- **AOS** (Animate On Scroll) – animacje przy przewijaniu
- **React Slick** – karuzele
- **Iconify** – ikony (@iconify/react, @iconify/icons-ion)

### Komunikacja & Powiadomienia
- **Axios** – zapytania HTTP
- **React Hot Toast** – powiadomienia toast

### Narzędzia
- **date-fns** – obsługa dat
- **gray-matter** – parsowanie front matter (Markdown)
- **remark** / **remark-html** – przetwarzanie Markdown
- **Sharp** – optymalizacja obrazów

### Narzędzia deweloperskie
- **gh-pages** – deploy na GitHub Pages
- **ESLint** – linting

## Skrypty

```bash
npm run dev      # Serwer deweloperski
npm run build    # Budowanie produkcyjne
npm run start    # Uruchomienie produkcji
npm run lint     # Lintowanie kodu
npm run deploy   # Deploy na GitHub Pages
```

## Internacjonalizacja (i18n)

Wszystkie teksty strony znajdują się w pliku `i18n/en.json`. Aby zmienić treść wyświetlaną na stronie, edytuj ten plik – zmiany będą widoczne po odświeżeniu aplikacji.

## Konfiguracja

Uzupełnij zmienne w pliku `.env` (np. `NEXTAUTH_SECRET`, `NEXTAUTH_URL` dla NextAuth).
