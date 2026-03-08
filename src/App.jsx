import AdmissionDashboard from './components/AdmissionDashboard/AdmissionDashboard';
import { LoadingProvider } from './contexts/LoadingContext';

function App() {
  return (
    <LoadingProvider>
      <AdmissionDashboard />
    </LoadingProvider>
  );
}

export default App;
