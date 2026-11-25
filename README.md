# BizSphere AI – Your Smart Business Assistant

An AI-powered business assistant built with **Next.js**, **TypeScript**, **Tailwind CSS**, and the official **Google Gemini SDK (`@google/genai`)**.

It helps users learn and apply concepts in **Sales**, **Marketing**, **Human Resources (HR)**, and **Business Management** with clear explanations, practical examples, and step-by-step guidance. It also includes an A4 portrait **College Project Poster** at `/poster` with a live, dynamic QR code pointing to the deployed chatbot.

## Features

- **Real Gemini AI Integration**: Uses `@google/genai` (`gemini-4-hydrogen`) via a secure Next.js backend API route (`/api/chat`).
- **Four Core Business Domains**: Sales, Marketing, Human Resources, and Business Management.
- **Session Chat History & Follow-ups**: Multi-turn context preserved throughout the chat session.
- **Suggested Questions & Clear Chat**: One-click starter prompts by category and instant session reset.
- **A4 Project Poster (`/poster`)**: Print-ready A4 portrait layout with student details, dynamic QR code (`window.location.origin + "/"`), and **Print / Save as PDF** button.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create your local environment file from `.env.example`:
   ```bash
   cp .env.example .env.local
   ```
3. Get a Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey) and add it to `.env.local`:
   ```env
   GEMINI_API_KEY=your_actual_gemini_api_key
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:3000` for the chatbot and `http://localhost:3000/poster` for the printable A4 poster.

## Deploying to Vercel

1. Push this project to a GitHub repository (or import the folder via Vercel CLI).
2. Go to [vercel.com](https://vercel.com), click **Add New... → Project**, and import your repository.
3. Expand **Environment Variables** before clicking Deploy (or go to **Project Settings → Environment Variables** after creating the project):
   - **Key**: `GEMINI_API_KEY`
   - **Value**: Your Google Gemini API key
   - **Environments**: Production, Preview, and Development
4. Click **Deploy**.
5. Once deployed, open `https://your-project-name.vercel.app/poster` — the QR code automatically updates to your live Vercel URL!
