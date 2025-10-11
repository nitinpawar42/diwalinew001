# Reseller Management Web Application Blueprint

## 1. Project Overview

This document outlines the plan for building a complete Reseller Management Web Application. The application will feature two distinct user roles, Admin and Reseller, with role-based access control. It will be a Single Page Application (SPA) built using React, with Firebase for authentication and database services.

## 2. Core Features & Design

### Style and Design
*   **UI Framework:** React with functional components and Hooks.
*   **Styling:** Tailwind CSS for a modern, utility-first approach.
*   **Responsiveness:** Mobile-first responsive design.
*   **Visuals:**
    *   Dashboard cards for displaying statistics.
    *   Sidebar navigation for easy access to different sections.
    *   Toasts/snackbars for user feedback on actions.
    *   Loaders to indicate data fetching.
    *   Dark mode toggle for user preference.

### Features
*   **Authentication:**
    *   User registration and login using Firebase Authentication (Email/Password and Google Sign-In).
    *   Resellers register with a `pending` status.
*   **Role-Based Access Control:**
    *   **Admin:** Can approve/reject reseller applications, view all resellers, and see application-wide statistics.
    *   **Reseller:** Can manage their profile, add products/orders, and view their order history once approved.
*   **Database:**
    *   Firestore will be used to store user information, orders, and products.
    *   `/users` collection for user data.
    *   `/orders` collection for order data.
    *   `/products` collection for product data.
*   **Routing:**
    *   Protected routes for admin and reseller dashboards using React Router.

## 3. Current Plan: Initial Scaffolding

This is the plan for the current development phase:

1.  **Project Cleanup:** Remove existing Astro.js files and dependencies to prepare for a new React project.
2.  **Dependency Installation:** Install React, React Router, Firebase, and Tailwind CSS.
3.  **Project Structure:** Create the folder structure for a scalable React application.
4.  **Firebase Configuration:** Set up the Firebase configuration file.
5.  **Basic Authentication Flow:** Implement registration and login pages.
6.  **Basic Routing:** Set up the main application router with public and protected routes.
