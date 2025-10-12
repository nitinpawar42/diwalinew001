
# Project Blueprint: Diwali Celebration Website

## 1. Overview

This project is a visually rich, single-page web application to celebrate the festival of Diwali. It will feature a modern, festive design, incorporating traditional Diwali elements with interactive components to create an engaging user experience. The site will be built using Astro.js and React, optimized for performance and visual appeal.

## 2. Style, Design, and Features (Initial Version)

### 2.1. Visual Design

*   **Color Palette:**
    *   **Primary:** Deep Indigo (`#2c3e50`) for the background, evoking a night sky.
    *   **Accents:** Bright Gold (`#ffd700`), Vibrant Orange (`#ff8c00`), and Warm Red (`#dc3545`) for text, highlights, and interactive elements.
    *   **Texture:** A subtle noise texture will be applied to the background to add a premium, tactile feel.
*   **Typography:**
    *   **Headings:** A festive, elegant script font (e.g., "Lobster" or a similar Google Font).
    *   **Body:** A clean, modern sans-serif font (e.g., "Lato") for readability.
*   **Iconography:**
    *   Use icons of diyas (oil lamps), lanterns, and fireworks to enhance the theme.
*   **Layout:**
    *   A centered, single-column layout that is mobile-responsive.
    *   A prominent hero section with a large, welcoming message.

### 2.2. Features

*   **Hero Section:** A main greeting for Diwali.
*   **Interactive Element:** An animated "field" of glowing diyas to create a sense of warmth and celebration.
*   **Festive Message:** A short section with a heartfelt Diwali wish.

## 3. Current Plan: Initial Build

Here is the plan to create the first version of the Diwali celebration website:

1.  **Setup Basic Structure:**
    *   Modify the main layout (`src/layouts/Layout.astro`) to include the dark background, festive fonts from Google Fonts, and basic CSS reset.
2.  **Build the Main Page:**
    *   Update the `src/pages/index.astro` file to define the page structure.
    *   Add a hero section with the main heading "Happy Diwali!".
    *   Add a paragraph with a festive message.
3.  **Create Interactive Component:**
    *   Create a new React component `src/components/AnimatedDiyas.jsx`.
    *   This component will render multiple "diya" elements with a glowing and flickering animation using CSS.
4.  **Integrate and Style:**
    *   Import and add the `AnimatedDiyas` component to the `index.astro` page.
    *   Apply final styling to all elements, ensuring a polished and cohesive look.
    *   Ensure the page is responsive on mobile devices.
