# Admission Analytics Dashboard

A simple, responsive web dashboard built React and Vite that displays university admission statistics. It visualizes data using Recharts and allows filtering application trends by date.

## Features

- **Applicant Metrics:** Displays total, verified, and rejected applicant counts.
- **Program Distribution:** A bar chart showing the number of applications received for each academic program.
- **Application Trends:** A line chart plotting the number of applications over time, with custom date range filtering.
- **Responsive Layout:** Built with Tailwind CSS to ensure the dashboard works across desktop, tablet, and mobile screens.

## Tech Stack

This project was built using the following technologies:
- **React 18**
- **Vite** (Development server runs on port 3000)
- **Tailwind CSS v4** (For styling)
- **Recharts** (For interactive data visualization)

## Project Structure

```text
src/
├── api/
│   └── analytics.js          # Simulates API calls using mock data
├── components/
│   ├── AdmissionDashboard/   # The main dashboard with layout and charts
│   ├── MetricCard/           # Shared card component for top-level stats
│   └── shared/               # Loading spinners and empty state components
├── App.jsx                   # Main application entry point
├── main.jsx                  # React DOM rendering
└── index.css                 # Global CSS and Tailwind directives
```

## Running the Project Locally

### 1. Requirements
Ensure that you have [Node.js](https://nodejs.org/) installed on your computer.

### 2. Install Dependencies
Clone the repository, open a terminal in the project folder, and run:
```bash
npm install
```

### 3. Start the Development Server
Run the following command to start the Vite server:
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:3000`.

### 4. Build for Production
To create an optimized production build, run:
```bash
npm run build
```
This will generate the built assets in the `dist` folder.
