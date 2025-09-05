import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../index.css';

const plans = [
  {
    id: 'weekly',
    title: 'Weekly Plan',
    price: '$5',
    billing: 'per week',
    features: [
      '48 room designs',
      'Save up to 3 designs',
      'Standard rendering quality',
    ],
    current: false,
    featured: false,
  },
  {
    id: 'monthly',
    title: 'Monthly Plan',
    price: '$15',
    billing: 'per month',
    features: [
      '90 room designs',
      'Real photo comparisons',
      'HD quality renders',
    ],
    current: false,
    featured: true,
  },
  {
    id: 'yearly',
    title: 'Yearly Plan',
    price: '$120',
    billing: 'per year',
    features: [
      'Unlimited Room Designs',
      'Multi-room project designs',
      'Custom material imports',
    ],
    current: false,
    featured: false,
  },
];

export default function Plans() {
  const navigate = useNavigate();
  return (
    <div className="container">
      <div className="main-title">Transform Your Space with 3D Decor Studio</div>
      <div className="main-subtitle">Choose the plan that fits your interior design needs.</div>
      <div className="subscription-plans">
        {plans.map((plan) => (
          <div
            className={`plan-card${plan.featured ? ' featured' : ''}`}
            key={plan.id}
            id={plan.id}
          >
            {plan.featured && <div className="popular-badge">Most Popular</div>}
            <div className="plan-header">
              <h2 className="plan-title">{plan.title}</h2>
              <div className="plan-price">
                <span className="price">{plan.price}</span>
                <span className="billing-period">{plan.billing}</span>
              </div>
            </div>
            <div className="plan-features">
              {plan.features.map((feature, i) => (
                <div className="planssfeature" key={i}>
                  <div className="check-icon"></div>
                  {feature}
                </div>
              ))}
            </div>
            <button
              className={`plan-select${plan.current ? ' current' : ''}`}
              onClick={() => navigate(`/payment?plan=${plan.id}`)}
              disabled={plan.current}
            >
              {plan.current ? 'Current Plan' : 'Choose Plan'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}