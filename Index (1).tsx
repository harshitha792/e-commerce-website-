import { useAuth } from "@/hooks/useAuth";
import { HeroBackground } from "@/components/HeroBackground";
import { AuthCard } from "@/components/AuthCard";
import { HomePage } from "@/components/HomePage";
import { CartDrawer } from "@/components/CartDrawer";

const Index = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <>
        <HeroBackground />
        <div className="flex min-h-screen items-center justify-center">
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground text-sm">Loading...</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <HeroBackground />
      <CartDrawer />
      {!user ? (
        <div className="flex min-h-screen items-center justify-center px-4">
          <AuthCard />
        </div>
      ) : (
        <HomePage />
      )}
    </>
  );
};

export default Index;
