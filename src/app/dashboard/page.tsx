'use client';

import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Header from "@/components/Header";
import PDFCard from "@/components/PDFCard";

// Sample data matching the image
const sampleDocuments = [
  {
    id: "1",
    filename: "annual-report-2024.pdf",
    uploadedAt: "30 minutes ago",
    score: 95,
    status: "excellent" as const
  },
  {
    id: "2", 
    filename: "product-documentation.pdf",
    uploadedAt: "about 2 hours ago",
    score: 78,
    status: "good" as const
  },
  {
    id: "3",
    filename: "company-brochure.pdf", 
    uploadedAt: "1 day ago",
    score: 45,
    status: "needs-work" as const
  },
  {
    id: "4",
    filename: "training-manual.pdf",
    uploadedAt: "2 days ago", 
    score: 82,
    status: "good" as const
  }
];

export default function DashboardPage() {
  const { isSignedIn, isLoaded } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      router.push("/");
    }
  }, [isLoaded, isSignedIn, router]);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-900 flex items-center justify-center">
        <div className="text-lg text-gray-600 dark:text-gray-400">Loading...</div>
      </div>
    );
  }

  if (!isSignedIn) {
    return null;
  }
  
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <Header />
      
      {/* Main Content */}
      <main className="pt-24 px-6 pb-8">
        <div className="max-w-7xl mx-auto">
          {/* Page Title */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Your PDF Documents
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Manage and analyze PDF accessibility compliance
            </p>
          </div>

          {/* PDF Documents Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sampleDocuments.map((document) => (
              <PDFCard key={document.id} document={document} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}


