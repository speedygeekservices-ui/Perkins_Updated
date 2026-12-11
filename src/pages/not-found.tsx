import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { setPageMetadata } from "@/lib/seo";

export default function NotFound() {
  React.useEffect(() => {
    setPageMetadata({
      title: "Page Not Found | The Perkins Agency",
      description: "The page you requested could not be found.",
      path: window.location.pathname,
      noindex: true,
    });
  }, []);

  return (
    <main id="main-content" className="min-h-screen w-full flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md mx-4">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2">
            <AlertCircle className="h-8 w-8 text-red-500" />
            <h1 className="text-2xl font-bold text-gray-900">404 Page Not Found</h1>
          </div>

          <p className="mt-4 text-sm text-gray-600">The page may have moved or the address may be incorrect.</p>
          <a href="/" className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-maroon px-5 font-bold text-white">Return to the homepage</a>
        </CardContent>
      </Card>
    </main>
  );
}
