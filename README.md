# Vital Meet

This is a video conferencing application built with Next.js, Stream, and Clerk. It aims to replicate some of the core functionalities of Google Meet, providing a platform for users to create, manage, and join video meetings.

## Features

*   **User Authentication:** Secure sign-up and sign-in functionality using Clerk.
*   **Create Meetings:** Instantly start a new meeting.
*   **Schedule Meetings:** Plan meetings for a future date and time.
*   **Join Meetings:** Join existing meetings using a meeting link.
*   **Personal Room:** A dedicated personal room for each user for instant meetings.
*   **Meeting Views:**
    *   **Upcoming:** View all your scheduled future meetings.
    *   **Previous:** Access a list of your past meetings.
    *   **Recordings:** View and play back recorded meetings (requires Stream configuration).
*   **In-Meeting Controls:** Mute/unmute microphone, start/stop camera, and end the call.
*   **Responsive Design:** A mobile-friendly interface that works across different devices.

## Technologies Used

*   **Framework:** [Next.js](https://nextjs.org/)
*   **Authentication:** [Clerk](https://clerk.com/)
*   **Video & Audio:** [Stream](https://getstream.io/video/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
*   **UI Components:** [Shadcn/ui](https://ui.shadcn.com/)
*   **Language:** [TypeScript](https://www.typescriptlang.org/)

## Getting Started

Follow these instructions to get a local copy up and running.

### Prerequisites

*   Node.js (v20 or later)
*   npm

### Installation

1.  **Clone the repository:**
    ```bash
    git clone -b meetingbot-v2 https://github.com/Singularity-Works-Inc/meeting-bot.git
    cd meeting-bot
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env.local` file in the root of your project and add the necessary environment variables. You can use the `.env.example` file as a template.
    ```bash
    cp .env.example .env.local
    ```
    You will need to get API keys from:
    *   [Clerk](https://clerk.com/)
    *   [Stream](https://getstream.io/)

4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
/
├── app/                # Main application routes and pages
│   ├── (auth)/         # Authentication routes (sign-in, sign-up)
│   ├── (root)/         # Core application routes after login
│   └── layout.tsx      # Root layout
├── components/         # Reusable React components
│   └── ui/             # UI components from Shadcn
├── constants/          # Constant values and configurations
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
├── providers/          # Context providers (e.g., Stream client)
└── public/             # Static assets (icons, images)

