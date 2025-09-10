import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const HeroSection: React.FC = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const features = [
    {
      icon: '📄',
      title: 'Document Management',
      description: 'Upload, organize, and track all your documents in one centralized system.'
    },
    {
      icon: '🔄',
      title: 'Workflow Automation',
      description: 'Streamline approval processes with automated workflow management.'
    },
    {
      icon: '👥',
      title: 'Department Access',
      description: 'Role-based access control for different departments and user types.'
    },
    {
      icon: '📊',
      title: 'Real-time Analytics',
      description: 'Track document status and workflow progress with live updates.'
    }
  ]

  // Enhanced department overview with detailed descriptions
  const departmentOverview = [
    {
      id: 'operations',
      name: 'Operations',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      description: 'Manages operational workflows and ensures seamless document processing across all metro systems.'
    },
    {
      id: 'finance',
      name: 'Finance',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
        </svg>
      ),
      description: 'Handles budget approvals, financial documents, and maintains fiscal transparency in all transactions.'
    },
    {
      id: 'hr',
      name: 'Human Resources',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      description: 'Oversees employee documentation, training records, and personnel management workflows.'
    },
    {
      id: 'engineering',
      name: 'Engineering',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      description: 'Manages technical specifications, safety protocols, and infrastructure documentation.'
    }
  ]

  // Document flow steps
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

  // Testimonials data
  const testimonials = [
    {
      quote: "The KMRL Document Management System has revolutionized how we handle project specifications. What used to take days now takes hours.",
      name: "Rajesh Kumar",
      role: "Senior Engineering Manager",
      department: "Engineering"
    },
    {
      quote: "Financial document processing is now seamless and transparent. The approval workflows have reduced processing time by 60%.",
      name: "Priya Menon",
      role: "Finance Director",
      department: "Finance"
    },
    {
      quote: "Managing employee records and training documentation has never been easier. The system keeps everything organized and accessible.",
      name: "Suresh Nair",
      role: "HR Operations Lead",
      department: "Human Resources"
    }
  ]

  const departments = [
    { id: 'engineering', name: 'Engineering', icon: '⚙️', color: 'bg-blue-500' },
    { id: 'procurement', name: 'Procurement', icon: '📦', color: 'bg-green-500' },
    { id: 'finance', name: 'Finance', icon: '💰', color: 'bg-yellow-500' },
    { id: 'hr', name: 'Human Resources', icon: '👥', color: 'bg-purple-500' }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-olive-50 to-beige-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Welcome to <span className="text-olive">KMRL</span>
            </h1>
            <h2 className="text-3xl font-semibold text-brown mb-8">
              Document Workflow Management System
            </h2>
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
              Streamline your document processes with our comprehensive workflow management 
              solution designed specifically for Kochi Metro Rail Limited.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/login"
                className="bg-olive hover:bg-olive-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors inline-flex items-center justify-center"
              >
                Get Started
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <button className="border-2 border-olive text-olive hover:bg-olive hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Department Overview Section */}
      <section className="py-20 bg-gradient-to-br from-olive-50 to-beige-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Department Overview
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Four key departments working together to ensure efficient document management across KMRL.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {departmentOverview.map((dept, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="w-16 h-16 bg-olive rounded-full flex items-center justify-center text-white mx-auto mb-6">
                  {dept.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{dept.name}</h3>
                <p className="text-gray-600 leading-relaxed">{dept.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Description Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Platform Description
            </h2>
          </div>
          
          <div className="bg-gradient-to-r from-olive-50 to-beige-50 rounded-2xl p-12">
            <div className="max-w-4xl mx-auto text-center">
              <h3 className="text-2xl font-semibold text-olive mb-6">
                Transforming Document Management for Modern Transportation
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                Our comprehensive platform revolutionizes how Kochi Metro Rail Limited manages, processes, and secures critical documents. 
                By implementing intelligent workflow automation and centralized data management, we eliminate administrative bottlenecks 
                while ensuring complete transparency and accountability.
              </p>
              
              <div className="grid md:grid-cols-3 gap-8 mt-12">
                <div className="text-center">
                  <div className="w-16 h-16 bg-olive rounded-full flex items-center justify-center text-white mx-auto mb-4">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Streamlined Processes</h4>
                  <p className="text-gray-600 text-sm">Reduce processing time by up to 70% with automated workflows</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-brown rounded-full flex items-center justify-center text-white mx-auto mb-4">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.012-3.012l1.388 1.388a2 2 0 010 2.828l-1.388 1.388" />
                    </svg>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Reduced Administrative Burden</h4>
                  <p className="text-gray-600 text-sm">Eliminate manual paperwork and repetitive tasks</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-olive rounded-full flex items-center justify-center text-white mx-auto mb-4">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Secure Centralized Data</h4>
                  <p className="text-gray-600 text-sm">Enterprise-grade security with role-based access controls</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Document Flow Section */}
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

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              What Our Team Says
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Hear from KMRL professionals who experience the benefits of our document management system daily.
            </p>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-xl">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
              >
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="w-full flex-shrink-0 px-4">
                    <div className="bg-gradient-to-br from-olive-50 to-beige-50 rounded-xl p-8 mx-auto max-w-4xl">
                      <div className="text-center">
                        <svg className="w-12 h-12 text-olive mx-auto mb-6" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
                        </svg>
                        <blockquote className="text-xl text-gray-700 mb-6 italic">
                          "{testimonial.quote}"
                        </blockquote>
                        <div className="flex items-center justify-center space-x-4">
                          <div className="w-16 h-16 bg-olive rounded-full flex items-center justify-center text-white font-semibold text-lg">
                            {testimonial.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div className="text-left">
                            <div className="font-semibold text-gray-900">{testimonial.name}</div>
                            <div className="text-gray-600">{testimonial.role}</div>
                            <div className="text-olive text-sm">{testimonial.department}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Navigation Buttons */}
            <div className="flex justify-center space-x-4 mt-8">
              <button
                onClick={() => setCurrentTestimonial(currentTestimonial > 0 ? currentTestimonial - 1 : testimonials.length - 1)}
                className="w-12 h-12 bg-olive hover:bg-olive-600 text-white rounded-full flex items-center justify-center transition-colors shadow-lg"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={() => setCurrentTestimonial(currentTestimonial < testimonials.length - 1 ? currentTestimonial + 1 : 0)}
                className="w-12 h-12 bg-olive hover:bg-olive-600 text-white rounded-full flex items-center justify-center transition-colors shadow-lg"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            
            {/* Testimonial indicators */}
            <div className="flex justify-center space-x-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentTestimonial ? 'bg-olive' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Powerful Features for Modern Workflow
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Everything you need to manage documents efficiently and automate your approval processes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-xl bg-gray-50 hover:bg-olive-50 transition-colors">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="py-20 bg-gradient-to-br from-beige-50 to-olive-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Department Dashboards
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Specialized interfaces for each department with tailored workflow management.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {departments.map((dept) => (
              <Link
                key={dept.id}
                to={`/dashboard/${dept.id}`}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="p-6 text-center">
                  <div className={`w-16 h-16 ${dept.color} rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-4`}>
                    {dept.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{dept.name}</h3>
                  <p className="text-gray-600 text-sm">Access {dept.name.toLowerCase()} dashboard</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-olive text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">1000+</div>
              <div className="text-olive-200">Documents Processed</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-olive-200">Active Users</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">4</div>
              <div className="text-olive-200">Departments</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">99%</div>
              <div className="text-olive-200">Uptime</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Streamline Your Workflow?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Join KMRL's digital transformation and experience efficient document management.
          </p>
          <Link
            to="/login"
            className="bg-olive hover:bg-olive-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors inline-flex items-center"
          >
            Start Your Journey
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  )
}

export default HeroSection
