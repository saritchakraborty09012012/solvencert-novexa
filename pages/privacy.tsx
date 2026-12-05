import React from 'react';
import CompanyLayout from '@/components/layout/CompanyLayout';

export default function PrivacyPage() {
  return (
    <CompanyLayout title="Privacy Policy" description="SolveNCERT Privacy Policy." canonical="/privacy" breadcrumb="Privacy Policy" lastUpdated="December 2026">
      <h1>Privacy Policy</h1>
      <p className="lead">Your privacy matters. This policy explains how SolveNCERT collects, uses, and protects your information.</p>

      <h2>1. Information We Collect</h2>
      <h3>Account Information</h3>
      <p>When you create an account, we collect your full name, email address, date of birth, and optionally your phone number.</p>
      <h3>Usage Data</h3>
      <p>We collect information about how you use SolveNCERT — pages visited, chapters viewed, AI queries made, and session duration — to improve the platform.</p>
      <h3>Device Information</h3>
      <p>We may collect device identifiers and browser type for security purposes and to enforce guest usage limits.</p>

      <h2>2. How We Use Your Information</h2>
      <ul>
        <li>To provide and improve our educational services</li>
        <li>To personalise your learning experience</li>
        <li>To send account-related notifications</li>
        <li>To process premium subscriptions and verify payments</li>
        <li>To prevent fraud and abuse</li>
        <li>To analyse platform performance and usage</li>
      </ul>

      <h2>3. Data Storage and Security</h2>
      <p>Your data is stored securely using Supabase, a SOC 2 Type II certified platform. We use TLS encryption for data in transit and encryption at rest. Payment screenshots are stored in private, access-controlled storage.</p>

      <h2>4. Sharing of Information</h2>
      <p>We do not sell, trade, or rent your personal information. We share only what is needed for the features listed below, with the providers named here. Each provider handles that data under its own privacy terms.</p>

      <ul className="privacy-services">
        <li>
          <strong>Supabase — accounts, database, files and live collaboration</strong>
          <ul>
            <li><strong>Used for:</strong> Sign-up and login, your profile, bookmarks, history, notes, flashcards, quizzes and test attempts, feedback, queries, payments, and the Study Room (presence, whiteboard and chat).</li>
          </ul>
        </li>
        <li>
          <strong>Google — sign-in and fonts</strong>
          <ul>
            <li><strong>Used for:</strong> The optional “Sign in with Google” button and for loading the site's fonts.</li>
            <li>If you choose Google sign-in, Google authenticates you and returns your basic profile and avatar; avatar images are served from Google's image host.</li>
            <li>Font requests go directly to Google Fonts — no study data is sent to Google for fonts.</li>
          </ul>
        </li>
        <li>
          <strong>Groq — AI help and payment checks</strong>
          <ul>
            <li><strong>Used for:</strong> Answering doubts, explaining or simplifying solutions, the Ask Anything chatbot, AI-generated questions, and checking UPI payment details.</li>
            <li><strong>Data shared:</strong> Your question, recent chat messages, the related official solution, text you paste or upload.</li>
          </ul>
        </li>
        <li>
          <strong>Google Gemini — AI Learn, Answer Checker and study tools</strong>
          <ul>
            <li><strong>Used for:</strong> The AI tutor and avatar, checking handwritten answers, and generating notes, flashcards, quizzes, practice papers and mock tests.</li>
            <li><strong>Data shared:</strong> Your chat history and learning preferences, typed answers, photos of answer sheets and any attachments you provide.</li>
          </ul>
        </li>
        <li>
          <strong>Algolia — site search</strong>
          <ul>
            <li><strong>Used for:</strong> Finding chapters and questions from the search page, including alternative names and misspellings.</li>
            <li><strong>Data shared:</strong> The search terms you type.</li>
            <li>The index contains our own public NCERT material; if the service is unavailable, search runs locally in your browser instead.</li>
          </ul>
        </li>
        <li>
          <strong>PostHog — product analytics</strong>
          <ul>
            <li><strong>Used for:</strong> Understanding which pages and features are used so we can improve them.</li>
          </ul>
        </li>
        <li>
          <strong>Reoon — email verification</strong>
          <ul>
            <li><strong>Used for:</strong> Checking that a signup email address is deliverable before an account is created.</li>
            <li><strong>Data shared:</strong> Only the email address you enter at signup.</li>
          </ul>
        </li>
        <li>
          <strong>Hosting — Vercel</strong>
          <ul>
            <li><strong>Used for:</strong> Hosting the site and running its server functions.</li>
            <li>They receive standard request information such as IP address and browser details.</li>
          </ul>
        </li>
        <li>
          <strong>Other browser and platform features</strong>
          <ul>
            <li>Google Search Console is used only for site verification — no user data.</li>
            <li>The WhatsApp share button opens a prefilled message with the referral text and link you choose to share.</li>
            <li>Voice search and Read Aloud use your browser's built-in speech APIs: microphone audio is handled by your browser or device provider and is not stored by us.</li>
          </ul>
        </li>
      </ul>

      <h2>5. Cookies and Local Storage</h2>
      <p>We use cookies and browser local storage to remember your preferences (theme, session state) and to enforce guest usage limits. You can clear these at any time through your browser settings.</p>

      <h2>6. Your Rights</h2>
      <p>You can access, correct, or delete your personal data any time, any where — directly from your account Settings page. No need to contact us for data management.</p>

      <h2>7. Changes to This Policy</h2>
      <p>We may update this privacy policy periodically. Significant changes will be communicated via email or a prominent notice on the platform.</p>

      <h2>8. Contact</h2>
      <p>For privacy-related queries, contact us via our <a href="/contact">Contact page</a>.</p>
    </CompanyLayout>
  );
}
