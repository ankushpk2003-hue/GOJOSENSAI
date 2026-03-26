# Kavach: Financial DNA Shield

Kavach is a modern, responsive web application that provides a real-time dashboard for monitoring financial transactions. It leverages cutting-edge AI to analyze the transaction stream and detect "mutations"—anomalies or potentially fraudulent activities—based on a user's unique financial behavior patterns.

## Key Features

- **Real-Time Transaction Feed**: Displays financial transactions as they occur.
- **AI-Powered Anomaly Detection**: Uses Google's Gemini model via Genkit to analyze each transaction against the user's recent history to identify suspicious activities (mutations).
- **Contextual AI Analysis**: Provides clear, human-readable reasons for why a transaction is flagged as a mutation, along with a confidence score.
- **Responsive Dashboard**: A clean, modern user interface built with ShadCN UI and Tailwind CSS that works seamlessly on desktop and mobile devices.
- **Interactive UI**: Users can inspect flagged transactions, see the AI's reasoning, and take action.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **AI/Generative AI**: [Firebase Genkit](https://firebase.google.com/docs/genkit) with Google's Gemini model.
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

## Getting Started

Follow these instructions to get the project up and running on your local machine.

### Prerequisites

- Node.js (v20 or later recommended)
- npm or yarn

### Installation

1.  **Clone the repository** (or download the source code).
2.  **Navigate to the project directory**:
    ```bash
    cd your-project-directory
    ```
3.  **Install dependencies**:
    ```bash
    npm install
    ```

### Running the Development Server

To start the development server, run the following command:

```bash
npm run dev
```

This will start the Next.js application on `http://localhost:9002`.

## Project Structure

- `src/app/`: Contains the main pages and layouts of the application, following the Next.js App Router structure.
- `src/components/`: Home to all the reusable React components, including UI elements from ShadCN and custom dashboard components.
- `src/ai/`: Holds the Genkit flows and AI-related logic.
  - `flows/analyze-transaction-for-mutation.ts`: The core Genkit flow that communicates with the Gemini model to detect transaction anomalies.
- `src/lib/`: Includes utility functions, type definitions (`types.ts`), and mock data (`mock-data.ts`).
- `public/`: For static assets like images and fonts.

## How the AI Analysis Works

The fraud detection system is powered by a Genkit flow defined in `src/ai/flows/analyze-transaction-for-mutation.ts`.

1.  **Trigger**: When a new transaction is processed, this flow is invoked.
2.  **Context Building**: It takes the new transaction details and a list of the user's 10 most recent transactions.
3.  **Prompting the LLM**: This information is formatted into a detailed prompt that instructs the AI model to act as a "financial DNA sequencing expert."
4.  **Analysis**: The model analyzes the new transaction in the context of the user's recent spending "rhythm, geography, and timing" to identify patterns that deviate from the norm.
5.  **Structured Response**: The flow is configured to require a JSON response from the model, which includes:
    - `isMutation` (boolean): Whether the transaction is suspicious.
    - `confidence` (number): The AI's confidence level in its assessment.
    - `reason` (string): A natural language explanation for its findings.

This approach allows for dynamic, context-aware fraud detection without needing to train a traditional machine-learning model on a massive, static dataset.
