import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import AnalysisForm from './components/AnalysisForm';
import ResultPage from './components/ResultPage';
import { getRecommendation } from './recommendationEngine';

function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [recommendation, setRecommendation] = useState(null);
  const [skinType, setSkinType] = useState(null);

  // Scroll to top when view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  const handleStartAnalysis = (selectedSkinType) => {
    setSkinType(selectedSkinType);
    setCurrentView('form');
  };

  const handleFormSubmit = (skinProfile) => {
    // Get recommendation from the engine
    const result = getRecommendation(skinProfile);
    setRecommendation(result);
    setCurrentView('result');
  };

  const handleRetake = () => {
    setRecommendation(null);
    setCurrentView('form');
  };

  const handleBackToLanding = () => {
    setCurrentView('landing');
  };

  return (
    <div className="min-h-screen">
      {/* Navbar - always visible */}
      <Navbar onAnalyzeClick={handleStartAnalysis} onGoHome={handleBackToLanding} />

      {/* Main Content - conditional rendering based on current view */}
      {currentView === 'landing' && (
        <Landing onAnalyzeClick={handleStartAnalysis} />
      )}

      {currentView === 'form' && (
        <AnalysisForm 
          skinType={skinType}
          onSubmit={handleFormSubmit}
          onBack={handleBackToLanding}
        />
      )}

      {currentView === 'result' && recommendation && (
        <ResultPage 
          recommendation={recommendation}
          onRetake={handleRetake}
        />
      )}
    </div>
  );
}

export default App;
