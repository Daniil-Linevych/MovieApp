# MovieApp

A bilingual (Ukrainian / English) movie catalog web application with a full admin panel for managing movies, persons, and tags.

## Features

**Public**
- Browse movies with poster, release year, and tags
- Movie detail page with description, cast, screenshots, and YouTube trailer
- Language switcher (UK / EN)

**Admin**
- Full CRUD for Movies, Persons, and Tags
- Tag selector with ability to quick-create
- Assign persons and tags to movies

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | PHP 8.2, Laravel 12 |
| Frontend | React, TypeScript |
| SSR Bridge | Inertia.js |
| Styling | Tailwind CSS |
| Database | PostgreSQL |
| i18n | mcamara/laravel-localization |
| Auth | Laravel React Starter Kits |
| Storage | Laravel Storage (public disk) |