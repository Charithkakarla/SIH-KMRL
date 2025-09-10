import React from 'react'

const DocumentFlow: React.FC = () => {
  const documentFlow = [
    {
      step: 1,
      title: 'Upload',
      description: 'Submit documents to the system',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
      )
    },
    {
      step: 2,
      title: 'Review',
      description: 'Department heads examine content',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      )
    },
    {
      step: 3,
      title: 'Approve',
      description: 'Authorized personnel grant approval',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      step: 4,
      title: 'Archive',
      description: 'Securely store for future reference',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8l6 6 6-6" />
        </svg>
      )
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-beige-50 to-olive-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Document Flow
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Follow the seamless journey of documents through our intelligent workflow system.
          </p>
        </div>

        <div className="relative">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-8 lg:space-y-0 lg:space-x-4">
            {documentFlow.map((step, index) => (
              <div key={index} className="flex flex-col items-center relative">
                {/* Step Circle */}
                <div className="w-20 h-20 bg-olive rounded-full flex items-center justify-center text-white shadow-lg mb-4 relative z-10">
                  {step.icon}
                </div>
                
                {/* Step Content */}
                <div className="text-center max-w-xs">
                  <div className="w-8 h-8 bg-brown rounded-full flex items-center justify-center text-white text-sm font-bold mx-auto mb-3">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                </div>
                
                {/* Arrow connector (hidden on last item) */}
                {index < documentFlow.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-olive opacity-30 transform translate-x-2 z-0">
                    <div className="absolute right-0 top-0 transform -translate-y-1/2">
                      <svg className="w-4 h-4 text-olive" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default DocumentFlow
