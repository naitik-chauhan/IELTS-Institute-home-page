import React from 'react';
import { Mic, FileText, Brain, Users } from 'lucide-react';
import FeatureCard from './FeatureCard';

const Features: React.FC = () => {
  const features = [
    {
      icon: Mic,
      title: 'Speaking Practice',
      description: 'Practice with AI-powered speaking simulations and get instant feedback on pronunciation, fluency, and coherence.',
      gradient: 'bg-gradient-to-br from-blue-500 to-blue-600'
    },
    {
      icon: FileText,
      title: 'Mock Tests',
      description: 'Take unlimited practice tests that mirror the actual IELTS format with detailed performance analytics.',
      gradient: 'bg-gradient-to-br from-green-500 to-green-600'
    },
    {
      icon: Brain,
      title: 'AI Band Score',
      description: 'Get accurate band score predictions powered by advanced AI algorithms trained on thousands of IELTS papers.',
      gradient: 'bg-gradient-to-br from-purple-500 to-purple-600'
    },
    {
      icon: Users,
      title: 'Personal Guidance',
      description: 'Receive one-on-one mentorship from certified IELTS trainers to address your specific weaknesses.',
      gradient: 'bg-gradient-to-br from-orange-500 to-orange-600'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Excellence IELTS?
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our comprehensive platform combines cutting-edge technology with proven teaching methods 
            to help you achieve your target IELTS band score efficiently.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              gradient={feature.gradient}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
