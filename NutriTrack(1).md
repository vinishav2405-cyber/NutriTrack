# NutriTrack.md

# NutriTrack --- Tamil Nadu Regional Nutrition Tracking Platform

## Purpose

This document is the single source of truth for building NutriTrack.
Follow it exactly. Complete one phase at a time.

------------------------------------------------------------------------

# Global Execution Rules

## Technology Stack

### Backend

-   Python 3.12+
-   Flask
-   Flask Blueprints
-   Flask-SQLAlchemy
-   Flask-Migrate
-   Flask-CORS
-   SQLite (development)
-   SQLAlchemy ORM

### Frontend

-   HTML5
-   CSS3
-   Bootstrap 5.3
-   JavaScript
-   React
-   Axios
-   Chart.js

## Design

Use the Banana Leaf Design System.

Goals: - Clean - Calm - Premium - South-Indian inspired - Mobile-first

Avoid: - Heavy shadows - Glassmorphism - Neon colors - Excessive
gradients

## Development Rules

-   Production-ready code only.
-   Modular architecture.
-   Reusable components.
-   Blueprint architecture.
-   REST APIs.
-   Responsive UI.
-   WCAG AA accessibility.
-   Do not rewrite working code.
-   Modify only necessary files.

## Token-Saving & Quota Rules

-   Be concise.
-   Use bullets.
-   One phase at a time.
-   Do not explain completed work.
-   Do not print full file contents unless requested.
-   Report only:
    -   What ran
    -   Result (OK/Error)
    -   Next step
-   Never generate future phases before current phase is complete.
-   Do NOT automate browser UI testing.
-   Do NOT run automated multi-turn tests against real LLM endpoints.
-   Only run local/playground commands.
-   Provide manual verification steps.
-   Wait for user logs before debugging.

------------------------------------------------------------------------

# Phase 1 -- Project Structure

Create exactly:

``` text
NutriTrack/
├── app/
│   ├── __init__.py
│   ├── models/
│   │   ├── user.py
│   │   ├── meal.py
│   │   ├── inventory.py
│   │   ├── recipe.py
│   │   ├── budget.py
│   │   └── badge.py
│   ├── routes/
│   │   ├── dashboard.py
│   │   ├── recipes.py
│   │   ├── inventory.py
│   │   ├── budget.py
│   │   ├── badges.py
│   │   ├── week.py
│   │   └── ai_chat.py
│   ├── templates/
│   ├── static/
│   │   ├── css/
│   │   ├── js/
│   │   └── assets/
│   └── api/routes.py
├── database/
├── requirements.txt
├── config.py
├── run.py
└── README.md
```

# Phase 2 -- Flask Configuration

Application factory. Configure: - SECRET_KEY - SQLALCHEMY_DATABASE_URI -
SQLALCHEMY_TRACK_MODIFICATIONS=False

Extensions: - SQLAlchemy - Flask-Migrate - Flask-CORS

# Phase 3 -- Banana Leaf Theme

``` css
:root{
--color-bg-primary:#F4F7F0;
--color-bg-card:#E3EBDD;
--color-sidebar-bg:#1F3A24;
--color-sidebar-active:#2E5234;
--color-text-primary:#1F3A24;
--color-text-secondary:#6B8268;
--color-text-tertiary:#86A082;
--color-accent-gold:#E8D9A0;
--color-accent-amber:#B5742E;
--color-accent-green:#2E5234;
--color-accent-blue:#3D7A8C;
--color-streak-bg:#E8D9A0;
--color-streak-text:#5C4A12;
--color-tip-bg:#1F3A24;
--color-tip-text:#E8D9A0;
--border-radius-card:10px;
--border-radius-pill:999px;
}
```

Apply globally.

# Phase 4 -- Layout

Desktop: - Fixed left sidebar - Main content - Right utility panel -
Floating chat bubble

Mobile: - Horizontal navigation - Floating chat retained

# Phase 5 -- Shared Components

-   Card
-   Progress Bar
-   Status Pill (good/warning/critical/info)
-   Metric Card

# Phase 6 -- Dashboard

-   Iron, Protein, Water, Calories cards
-   Weekly Chart (Chart.js)
-   Today's Tip
-   Meal Slots
-   Recipe Carousel

# Phase 7 -- Week

-   Nutrient selector
-   Seven-day chart
-   Heatmap colors
-   Repeated dishes
-   Nutrient gaps

# Phase 8 -- Recipes

Filters: - Nutrient gap - Inventory - Time - Diet Recipe cards: -
Image - Title - Time - Nutrient badge - Inventory status

# Phase 9 -- Recipe Detail

-   Hero image
-   Ingredients
-   Nutrient coverage
-   Step cards
-   Timer button
-   Mark as eaten

# Phase 10 -- Inventory

-   Search
-   Categories
-   Inventory table
-   Status pills
-   Recipe recommendation

# Phase 11 -- Budget

Metrics: - Weekly spend - Cost per protein gram - Cost per iron mg -
Savings estimate Charts: - Category breakdown - Weekly trend - Savings
tip

# Phase 12 -- Badges

-   XP
-   Level
-   Streak
-   Badge grid
-   Next milestone

# Phase 13 -- AI Nutritionist

-   Chat
-   Voice input
-   Suggested prompts
-   Message history

# Phase 14 -- Logging

-   Water
-   Meal
-   Activity
-   Photo
-   Voice

# Phase 15 -- React

Use React for: - Dashboard - Progress - Chat - Recipe filters -
Inventory search - Budget charts

Mount with:

::: {#dashboard-root}
:::

# Phase 16 -- REST API

GET: - /api/dashboard - /api/recipes - /api/inventory - /api/budget -
/api/badges

POST: - /api/log-meal - /api/log-water - /api/log-activity - /api/chat

Return JSON.

# Phase 17 -- Accessibility

-   WCAG AA
-   Keyboard navigation
-   Focus states
-   Screen reader labels
-   Responsive typography

# Phase 18 -- Performance

-   Lighthouse \>90
-   Lazy-load images
-   Bundle React
-   Minify assets
-   Responsive images

# Phase 19 -- Deliverables

Generate: - Flask backend - Models - UI - React components - REST APIs -
Charts - Banana Leaf theme - Component library - Documentation

# Phase 20 -- Completion

Do not proceed until: - Build succeeds - No known errors - Manual
verification complete - User approves next phase
