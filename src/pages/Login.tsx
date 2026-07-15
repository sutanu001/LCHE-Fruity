import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { trpc } from "@/providers/trpc";
import { useNavigate } from "react-router";

function getOAuthUrl() {
  const kimiAuthUrl = import.meta.env.VITE_KIMI_AUTH_URL;
  const appID = import.meta.env.VITE_APP_ID;
  const redirectUri = `${window.location.origin}/api/oauth/callback`;
  const state = btoa(redirectUri);

  const url = new URL(`${kimiAuthUrl || ""}/api/oauth/authorize`);
  url.searchParams.set("client_id", appID || "");
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", "profile");
  url.searchParams.set("state", state);

  return url.toString();
}

export default function Login() {
  const navigate = useNavigate();
  const utils = trpc.useUtils();
  const mockLogin = trpc.auth.mockLogin.useMutation({
    onSuccess: async () => {
      await utils.auth.me.invalidate();
      navigate("/");
    },
  });

  const isDevMode = !import.meta.env.VITE_KIMI_AUTH_URL || !import.meta.env.VITE_APP_ID;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#FFF5EE] to-[#FFE8E0]">
      <Card className="w-full max-w-sm shadow-xl border-[#FF8C69]/20">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-[#3E2723]">Welcome to LCHE</CardTitle>
          <CardDescription className="text-[#8D6E63]">
            {isDevMode ? "Local Developer Instance" : "Sign in to manage your account"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {isDevMode ? (
            <Button
              className="w-full bg-[#FF8C69] hover:bg-[#FF6B35] text-white"
              size="lg"
              disabled={mockLogin.isPending}
              onClick={() => {
                mockLogin.mutate();
              }}
            >
              {mockLogin.isPending ? "Signing in..." : "Sign in with Demo Account"}
            </Button>
          ) : (
            <Button
              className="w-full bg-[#FF8C69] hover:bg-[#FF6B35] text-white"
              size="lg"
              onClick={() => {
                window.location.href = getOAuthUrl();
              }}
            >
              Sign in with Kimi
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
