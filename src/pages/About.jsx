import React from 'react';
import { Award, Users, Heart, TrendingUp, Target, Shield } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Award,
      title: 'Quality First',
      description: 'We only offer products that meet our strict quality standards',
    },
    {
      icon: Users,
      title: 'Customer Focused',
      description: 'Your satisfaction is our top priority in everything we do',
    },
    {
      icon: Heart,
      title: 'Community Driven',
      description: 'Proud to serve and support the Palani community',
    },
    {
      icon: TrendingUp,
      title: 'Innovation',
      description: 'Always bringing you the latest and best products',
    },
    {
      icon: Target,
      title: 'Reliability',
      description: 'Consistent service you can count on every time',
    },
    {
      icon: Shield,
      title: 'Trust',
      description: 'Building lasting relationships through honest business',
    },
  ];

  const milestones = [
    { year: '2010', event: 'Zion Emporium founded in Palani' },
    { year: '2013', event: 'Expanded to electronics and appliances' },
    { year: '2016', event: 'Reached 1000+ happy customers' },
    { year: '2019', event: 'Added plumbing supplies division' },
    { year: '2022', event: 'Launched online shopping platform' },
    { year: '2024', event: 'Serving 5000+ satisfied customers' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-primary-hover text-primary-foreground py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <h1 className="text-5xl font-bold mb-6">About Zion Emporium</h1>
            <p className="text-xl opacity-90">
              Your trusted partner for quality furniture, electronics, and plumbing supplies
              in Palani since 2010
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h2 className="text-4xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  Zion Emporium was founded in 2010 with a simple mission: to provide the people
                  of Palani and surrounding areas with quality products at fair prices, backed by
                  exceptional customer service.
                </p>
                <p>
                  What started as a small furniture store has grown into a comprehensive retail
                  destination offering everything from premium furniture to cutting-edge electronics
                  and complete plumbing solutions.
                </p>
                <p>
                  Today, we're proud to serve over 5,000 satisfied customers and continue to be
                  a trusted name in the community. Our success is built on the relationships we've
                  formed and the trust we've earned over the years.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 animate-scale-in">
              <div className="bg-primary text-primary-foreground rounded-2xl p-8 text-center">
                <div className="text-5xl font-bold mb-2">14+</div>
                <div className="text-lg">Years</div>
              </div>
              <div className="bg-accent text-accent-foreground rounded-2xl p-8 text-center">
                <div className="text-5xl font-bold mb-2">5000+</div>
                <div className="text-lg">Customers</div>
              </div>
              <div className="bg-accent text-accent-foreground rounded-2xl p-8 text-center">
                <div className="text-5xl font-bold mb-2">500+</div>
                <div className="text-lg">Products</div>
              </div>
              <div className="bg-primary text-primary-foreground rounded-2xl p-8 text-center">
                <div className="text-5xl font-bold mb-2">3</div>
                <div className="text-lg">Categories</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-xl text-muted-foreground">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-background rounded-lg p-6 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="bg-primary text-primary-foreground w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <value.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Journey</h2>
            <p className="text-xl text-muted-foreground">
              Key milestones in our growth
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className="flex gap-6 mb-8 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex flex-col items-center">
                  <div className="bg-primary text-primary-foreground rounded-full w-16 h-16 flex items-center justify-center font-bold text-sm">
                    {milestone.year}
                  </div>
                  {index < milestones.length - 1 && (
                    <div className="w-0.5 flex-1 bg-border mt-2" />
                  )}
                </div>
                <div className="pb-8">
                  <p className="text-lg font-semibold">{milestone.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Visit Us Today</h2>
          <p className="text-xl mb-8 opacity-90">
            Experience the Zion Emporium difference in person
          </p>
          <div className="text-lg space-y-2">
            <p>Main Street, Palani</p>
            <p>Dindigul District, Tamil Nadu - 624601</p>
            <p className="mt-4">Open: Monday - Saturday, 9 AM - 8 PM</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
