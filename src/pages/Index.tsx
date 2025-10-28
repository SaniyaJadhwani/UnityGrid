import { useState } from "react";
import { useAuthRedux } from "@/hooks/useAuthRedux";
import Header from "@/components/Header";
import LandingPage from "@/components/LandingPage";
import Dashboard from "@/components/Dashboard";
import AuthDialog from "@/components/AuthDialog";

const Index = () => {
  const { user, isAuthenticated, logout } = useAuthRedux();
  const [showAuthDialog, setShowAuthDialog] = useState(false);

  const handleAuthenticated = () => {
    setShowAuthDialog(false);
  };

  const handleGetStarted = () => {
    if (isAuthenticated) {
      // Already authenticated, maybe scroll to dashboard or do nothing
      return;
    }
    setShowAuthDialog(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        isAuthenticated={isAuthenticated}
        onAuthClick={handleGetStarted}
        onLogout={logout}
        currentUser={user}
      />
      
      {isAuthenticated && user ? (
        <Dashboard user={user} />
      ) : (
        <LandingPage onGetStarted={handleGetStarted} />
      )}
      
      <AuthDialog
        open={showAuthDialog}
        onOpenChange={setShowAuthDialog}
        onAuthenticated={handleAuthenticated}
      />
    </div>
  );
};

export default Index;
