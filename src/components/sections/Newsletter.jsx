import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Container } from '../common/Container';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Mail, Sparkles } from 'lucide-react';

export const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className="py-20 relative overflow-hidden z-10">
      {/* Background Decorative Radial */}
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-accent-primary/5 blur-[120px] pointer-events-none" />

      <Container>
        <div className="max-w-3xl mx-auto">
          <Card className="relative overflow-hidden border-border-custom/40 shadow-premium p-8 sm:p-12 text-center flex flex-col items-center">
            {/* Corner glows */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-accent-secondary/5 blur-2xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent-primary/5 blur-2xl pointer-events-none" />

            <div className="w-12 h-12 rounded-2xl bg-accent-primary/10 border border-accent-primary/20 flex items-center justify-center text-accent-primary mb-6">
              <Mail className="w-6 h-6" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary mb-3">
              Stay Ahead of the Curve
            </h2>
            <p className="text-sm sm:text-base text-text-secondary max-w-lg mb-8">
              Get weekly breakdowns of real frontend interview questions, system design guides, and interactive lessons direct to your inbox.
            </p>

            {isSubscribed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center space-x-2 text-success font-bold py-2"
              >
                <Sparkles className="w-5 h-5 text-success" />
                <span>Thanks for subscribing! Check your inbox soon.</span>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="w-full max-w-md flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-grow bg-surface border border-border-custom hover:border-accent-primary/30 focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/25 rounded-xl px-4 py-3 text-sm text-text-primary placeholder-text-muted focus:outline-none transition-all duration-200"
                />
                <Button type="submit" variant="primary" className="py-3 px-6 whitespace-nowrap">
                  Subscribe
                </Button>
              </form>
            )}
          </Card>
        </div>
      </Container>
    </section>
  );
};
