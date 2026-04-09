# Smart Machine Fault Detection System

An AI-based minimalist web application that detects machine faults based on user-entered symptoms and suggests actionable solutions.

## 🌟 Features
- **Symptom Detection & Multi-Fault Logic**: Input mechanical, electrical, fluid, fuel, and other machine symptoms to get precise fault descriptions.
- **Microphone Support (Voice Input)**: Voice-to-text input using the Web Speech API.
- **Multilingual Support**: Real-time switching between English, Hindi, and Hinglish.
- **Dark / Light Mode**: Beautiful UI featuring a true black `#000000` dark mode and fresh green accents.
- **Serverless Backend**: Lightweight, fast, and scalable backend powered by Netlify Functions with 25+ failure scenario datasets.
- **Responsive UI**: Works perfectly on Desktop, Tablet, and Mobile.

## 🛠️ Tech Stack
- **Frontend**: HTML5, CSS3 Variables, Vanilla JavaScript
- **Backend**: Node.js via Netlify Serverless Functions
- **Deployment**: Netlify

## 🚀 Local Development Setup

To run this application locally, you will need the [Netlify CLI](https://docs.netlify.com/cli/get-started/) installed.

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd swapnilsss
   ```

2. Install dependencies (specifically the Netlify CLI if needed):
   ```bash
   npm install
   ```

3. Start the local Netlify development server:
   ```bash
   npm run dev
   # or
   npx netlify dev
   ```

4. Open your browser and navigate to `http://localhost:8888`.

## ☁️ Deployment

This project is configured to be deployed on **Netlify**.

1. Create a new site on Netlify and link it to your GitHub repository.
2. Netlify will automatically detect the `netlify.toml` file and build the serverless functions in the `netlify/functions` directory.
3. No complex build commands are needed for the frontend since it's static HTML/CSS/JS.

## 📄 License
This project is licensed under the MIT License.
