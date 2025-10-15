'use client';

interface PDFDocument {
  id: string;
  filename: string;
  uploadedAt: string;
  score: number;
  status: 'excellent' | 'good' | 'needs-work';
}

interface PDFCardProps {
  document: PDFDocument;
}

export default function PDFCard({ document }: PDFCardProps) {
  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'excellent':
        return {
          label: 'Excellent',
          bgColor: 'bg-blue-600',
          textColor: 'text-white',
          scoreColor: 'text-green-600 dark:text-green-400'
        };
      case 'good':
        return {
          label: 'Good',
          bgColor: 'bg-gray-200 dark:bg-gray-600',
          textColor: 'text-gray-700 dark:text-gray-300',
          scoreColor: 'text-yellow-600 dark:text-yellow-400'
        };
      case 'needs-work':
        return {
          label: 'Needs Work',
          bgColor: 'bg-red-600',
          textColor: 'text-white',
          scoreColor: 'text-red-600 dark:text-red-400'
        };
      default:
        return {
          label: 'Unknown',
          bgColor: 'bg-gray-200 dark:bg-gray-600',
          textColor: 'text-gray-700 dark:text-gray-300',
          scoreColor: 'text-gray-600 dark:text-gray-400'
        };
    }
  };

  const statusConfig = getStatusConfig(document.status);

  return (
    <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start space-x-4">
        {/* Document Icon */}
        <div className="w-12 h-12 bg-gray-100 dark:bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0">
          <svg className="w-6 h-6 text-gray-600 dark:text-gray-400" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
          </svg>
        </div>

        {/* Document Info */}
        <div className="flex-1 min-w-0">
          {/* Filename */}
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white truncate">
            {document.filename}
          </h3>

          {/* Upload Time */}
          <div className="flex items-center mt-2 text-sm text-gray-500 dark:text-gray-400">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
            </svg>
            {document.uploadedAt}
          </div>

          {/* Score and Status */}
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center">
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
              </svg>
              <span className={`text-lg font-semibold ${
                document.status === 'excellent' ? 'text-green-600 dark:text-green-400' :
                document.status === 'good' ? 'text-yellow-600 dark:text-yellow-400' :
                'text-red-600 dark:text-red-400'
              }`}>
                {document.score}%
              </span>
            </div>
            
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              document.status === 'excellent' ? 'bg-blue-600 text-white' :
              document.status === 'good' ? 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300' :
              'bg-red-600 text-white'
            }`}>
              {statusConfig.label}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
