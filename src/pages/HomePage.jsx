// // src/pages/HomePage.jsx
// import React, { useEffect } from 'react';
// import { Link } from 'react-router-dom';


// const HomePage = () => {
//   // Animation effects on scroll
//   useEffect(() => {
//     // Smooth scrolling
//     document.querySelectorAll('a[href^="#"]').forEach(anchor => {
//       anchor.addEventListener('click', function(e) {
//         e.preventDefault();
//         const target = document.querySelector(this.getAttribute('href'));
//         if (target) {
//           target.scrollIntoView({
//             behavior: 'smooth',
//             block: 'start'
//           });
//         }
//       });
//     });

//     // Animate expertise items
//     const expertiseObserver = new IntersectionObserver((entries) => {
//       entries.forEach(entry => {
//         if (entry.isIntersecting) {
//           entry.target.style.transform = 'translateY(0)';
//           entry.target.style.opacity = '1';
//         }
//       });
//     }, {
//       threshold: 0.1
//     });

//     document.querySelectorAll('.expertise-item').forEach(item => {
//       item.style.transform = 'translateY(20px)';
//       item.style.opacity = '0';
//       item.style.transition = 'all 0.6s ease';
//       expertiseObserver.observe(item);
//     });

//     // Add hover effects
//     document.querySelectorAll('.expertise-item, .benefit-card').forEach(item => {
//       item.addEventListener('mouseenter', function() {
//         this.style.boxShadow = '0 10px 25px rgba(100, 255, 218, 0.15)';
//       });
      
//       item.addEventListener('mouseleave', function() {
//         this.style.boxShadow = 'none';
//       });
//     });

//     // Animate trust badges
//     document.querySelectorAll('.trust-badge').forEach((badge, index) => {
//       badge.style.animationDelay = `${index * 0.1}s`;
//     });

//     // Cleanup
//     return () => {
//       document.querySelectorAll('.expertise-item, .benefit-card').forEach(item => {
//         item.removeEventListener('mouseenter', () => {});
//         item.removeEventListener('mouseleave', () => {});
//       });
//     };
//   }, []);

//   return (
//     <>
//       <style>
//         {`
//           @keyframes fadeInDown {
//             from { opacity: 0; transform: translateY(-30px); }
//             to { opacity: 1; transform: translateY(0); }
//           }
          
//           @keyframes fadeInUp {
//             from { opacity: 0; transform: translateY(30px); }
//             to { opacity: 1; transform: translateY(0); }
//           }
          
//           @keyframes fadeIn {
//             from { opacity: 0; }
//             to { opacity: 1; }
//           }
//         `}
//       </style>

//       {/* Header */}
//       <header className="main-header">
//         <div className="header-container">
//           <div className="logo-link">
//             <img src="/logo1.png" alt="MRG Engineering" className="header-logo" />
//             <span className="header-brand">MRG ENGINEERING</span>
//           </div>
//           <div className="header-actions">
//             <Link to="/login" className="signup-btn">
//               <i className="fas fa-handshake"></i>
              
//               <span>Investor Login</span>
//             </Link>
           
//           </div>
//         </div>
//       </header>

//       {/* Homepage Content */}
//       <div className="investor-homepage">
//         <div className="investor-container">
          
//           {/* Hero Section */}
//           <section className="hero-section">
//             <img src="/logo1.png" alt="MRG Engineering" className="hero-logo" />
//             <h1 className="hero-title">MRG ENGINEERING</h1>
//             <p className="hero-tagline">High-return investment opportunities in cutting-edge engineering projects. Join our portfolio of elite investors and capitalize on innovative infrastructure development across the Gulf region.</p>
            
//             <div className="trust-badges">
//               <div className="trust-badge">
//                 <i className="fas fa-shield-alt"></i>
//                 <span>Secure Investments</span>
//               </div>
//               <div className="trust-badge">
//                 <i className="fas fa-chart-line"></i>
//                 <span>20-35% Annual Returns</span>
//               </div>
//               <div className="trust-badge">
//                 <i className="fas fa-award"></i>
//                 <span>Established 2019</span>
//               </div>
//             </div>
//           </section>
//    {/* CTA Section */}
//           <section className="cta-section">
//             <h2 className="cta-title">Ready to Engineer Your Wealth?</h2>
//             <p className="cta-subtitle">Join our exclusive investor community and start earning premium returns on your capital. Minimum investment: $25,000</p>
//             <Link to="/login" className="cta-button">
//               <i className="fas fa-sign-in-alt"></i>
//               Access Investor Portal
//             </Link>
//           </section>
//           {/* Investment Process Section */}
//           <section className="process-section">
//             <div className="section-header">
//               <h2 className="section-title">Transparent Investment Process</h2>
//               <p className="section-subtitle">Our clear, step-by-step approach ensures you understand exactly how your investment grows</p>
//             </div>

//             <div className="returns-card">
//               <h3 className="returns-title">How Your Investment Generates Returns</h3>
              
//               <div className="calculation-steps">
//                 <div className="calculation-step">
//                   <div className="step-number">1</div>
//                   <div className="step-content">
//                     <h4>Capital Deployment</h4>
//                     <div className="step-formula">$Investment × 85% = Project Capital</div>
//                     <p className="step-description">85% of your investment is directly deployed to high-yield engineering projects with proven ROI models.</p>
//                   </div>
//                 </div>
                
//                 <div className="calculation-step">
//                   <div className="step-number">2</div>
//                   <div className="step-content">
//                     <h4>Quarterly Returns</h4>
//                     <div className="step-formula">Project Capital × (5-8%) = Quarterly Dividend</div>
//                     <p className="step-description">Earn 5-8% returns every quarter based on project performance and profit sharing.</p>
//                   </div>
//                 </div>
                
//                 <div className="calculation-step">
//                   <div className="step-number">3</div>
//                   <div className="step-content">
//                     <h4>Annual Growth</h4>
//                     <div className="step-formula">Quarterly Dividend × 4 + Capital Appreciation</div>
//                     <p className="step-description">20-35% annualized returns through combined dividends and capital appreciation.</p>
//                   </div>
//                 </div>
//               </div>
              
//               <div className="transparency-box">
//                 <i className="fas fa-search-dollar"></i>
//                 <h4>Full Financial Transparency</h4>
//                 <p className="transparency-text">Access real-time project financials, expense breakdowns, and ROI calculations through your investor dashboard.</p>
//               </div>
//             </div>
//           </section>

//           {/* Growth Strategy Section */}
//           <section className="growth-section">
//             <div className="section-header">
//               <h2 className="section-title">Strategic Growth Roadmap</h2>
//               <p className="section-subtitle">Our calculated expansion plan ensures sustainable growth and maximum investor returns</p>
//             </div>

//             <div className="strategy-card">
//               <h3 className="strategy-title">From $2M to $10M Portfolio</h3>
//               <p className="strategy-text">Through strategic reinvestment and portfolio diversification, we're systematically growing our managed assets while maintaining our industry-leading return rates. Each project is carefully vetted to align with our risk-adjusted return targets.</p>
              
//               <div className="milestone-highlight">
//                 <h4 className="milestone-title">Current Investment Portfolio</h4>
//                 <div className="milestone-amount">$2.4M</div>
//                 <div className="milestone-year">Managed Assets (2024)</div>
//                 <p className="milestone-text">Growing at 35% YoY through strategic reinvestment and new investor capital</p>
//               </div>
              
//               <div className="quote-box">
//                 <p className="quote-text">"We don't just promise returns—we engineer them through meticulous project selection, risk management, and operational excellence."</p>
//               </div>
//             </div>
//           </section>

   
//             <section class="expertise-section">
//                 <div class="section-header">
//                     <h2 class="section-title">Engineering Excellence</h2>
//                     <p class="section-subtitle">Specialized expertise that drives exceptional investment performance</p>
//                 </div>

//                 <div class="expertise-grid">
//                     <div class="expertise-item">
//                         <div class="expertise-icon">
//                             <i class="fas fa-hard-hat"></i>
//                         </div>
//                         <h4>Infrastructure Projects</h4>
//                         <p class="expertise-description">Commercial buildings, industrial facilities, and civil infrastructure with 25-40% ROI</p>
//                     </div>
                    
//                     <div class="expertise-item">
//                         <div class="expertise-icon">
//                             <i class="fas fa-solar-panel"></i>
//                         </div>
//                         <h4>Renewable Energy</h4>
//                         <p class="expertise-description">Solar and sustainable energy projects with government-backed returns</p>
//                     </div>
                    
//                     <div class="expertise-item">
//                         <div class="expertise-icon">
//                             <i class="fas fa-industry"></i>
//                         </div>
//                         <h4>Industrial Automation</h4>
//                         <p class="expertise-description">Smart manufacturing solutions with rapid payback periods</p>
//                     </div>
                    
//                     <div class="expertise-item">
//                         <div class="expertise-icon">
//                             <i class="fas fa-water"></i>
//                         </div>
//                         <h4>Water Management</h4>
//                         <p class="expertise-description">Desalination and water treatment projects in high-demand regions</p>
//                     </div>
//                 </div>
//             </section>

          
//             <section class="why-invest-section">
//                 <div class="section-header">
//                     <h2 class="section-title">Why Choose MRG Engineering?</h2>
//                     <p class="section-subtitle">Key advantages that make us the preferred choice for discerning investors</p>
//                 </div>

//                 <div class="benefits-grid">
//                     <div class="benefit-card">
//                         <h4><i class="fas fa-lock"></i> Capital Protection</h4>
//                         <p class="benefit-description">15% of all investments held in secure escrow accounts as capital protection buffer. Comprehensive insurance on all projects.</p>
//                     </div>
                    
//                     <div class="benefit-card">
//                         <h4><i class="fas fa-file-contract"></i> Legal Security</h4>
//                         <p class="benefit-description">Iron-clad investment agreements registered with Dubai Chamber of Commerce. Full compliance with UAE investment regulations.</p>
//                     </div>
                    
//                     <div class="benefit-card">
//                         <h4><i class="fas fa-video"></i> Live Project Monitoring</h4>
//                         <p class="benefit-description">24/7 access to live site cameras and real-time progress reports through investor dashboard.</p>
//                     </div>
                    
//                     <div class="benefit-card">
//                         <h4><i class="fas fa-calendar-check"></i> Scheduled Withdrawals</h4>
//                         <p class="benefit-description">Flexible quarterly dividend payments with options for reinvestment or withdrawal. No lock-in periods.</p>
//                     </div>
//                 </div>
//             </section>

       

//           {/* Footer */}
//           <footer className="investor-footer">
//             <div className="form-footer">
//               <p className="copyright">
//                 <i className="far fa-copyright"></i> 2019 MRG Engineering — All Rights Reserved
//               </p>
//               <p className="contact-info">
//                 <i className="fas fa-envelope"></i> mrgergulf@gmail.com | 
//                 <i className="fas fa-phone"></i> +971 XX XXX XXXX
//               </p>
//             </div>
//             <p className="footer-tagline">Engineering Excellence, Delivering Returns</p>
//           </footer>
//         </div>
//       </div>

//       {/* CSS Styles */}
//       <style jsx>{`
//         /* Reset & Base Styles */
//         * {
//           margin: 0;
//           padding: 0;
//           box-sizing: border-box;
//         }

//         body {
//           font-family: 'Poppins', sans-serif;
//           background: #0a192f;
//           color: #e6f1ff;
//           line-height: 1.6;
//           overflow-x: hidden;
//         }

//         /* ===== HOME PAGE STYLES ===== */
//         .investor-homepage {
//           min-height: 100vh;
//           background: 
//             linear-gradient(rgba(10, 25, 47, 0.85), rgba(10, 25, 47, 0.9)),
//             url('/login.png');
//           background-size: cover;
//           background-position: center;
//           background-attachment: fixed;
//           padding: 2rem;
//           overflow-y: auto;
//           padding-top: 80px; /* Space for fixed header */
//         }

//         .investor-container {
//           max-width: 1800px;
//           margin: 0 auto;
//         }

//         /* Hero Section */
//         .hero-section {
//           text-align: center;
//           padding: 3rem 2rem;
//           margin-bottom: 3rem;
//           background: rgba(17, 34, 64, 0.6);
//           border-radius: 20px;
//           border: 1px solid rgba(100, 255, 218, 0.15);
//           box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
//           animation: fadeInDown 1s ease-out;
//         }

//         .hero-logo {
//           width: 120px;
//           height: 120px;
//           margin: 0 auto 1.5rem;
//           background: white;
//           padding: 15px;
//           border-radius: 25px;
//           box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4);
//         }

//         .hero-title {
//           font-size: 3.5rem;
//           font-weight: 800;
//           background: linear-gradient(90deg, #64ffda, #a8ff78);
//           -webkit-background-clip: text;
//           background-clip: text;
//           color: transparent;
//           letter-spacing: 2px;
//           margin-bottom: 0.5rem;
//           text-transform: uppercase;
//         }

//         .hero-tagline {
//           font-size: 1.3rem;
//           color: #ccd6f6;
//           font-weight: 400;
//           max-width: 700px;
//           margin: 0 auto 2rem;
//           line-height: 1.6;
//         }

//         /* Trust Badges */
//         .trust-badges {
//           display: flex;
//           justify-content: center;
//           gap: 2rem;
//           margin-top: 2rem;
//           flex-wrap: wrap;
//         }

//         .trust-badge {
//           display: flex;
//           align-items: center;
//           gap: 0.8rem;
//           padding: 0.8rem 1.5rem;
//           background: rgba(100, 255, 218, 0.08);
//           border-radius: 10px;
//           border: 1px solid rgba(100, 255, 218, 0.2);
//           animation: fadeInUp 0.6s ease-out forwards;
//           opacity: 0;
//         }

//         .trust-badge i {
//           color: #64ffda;
//           font-size: 1.2rem;
//         }

//         .trust-badge span {
//           color: #e6f1ff;
//           font-weight: 500;
//           font-size: 0.95rem;
//         }

//         /* Investment Process Section */
//         .process-section {
//           margin-bottom: 4rem;
//           animation: fadeInUp 1s ease-out 0.3s both;
//         }

//         .section-header {
//           text-align: center;
//           margin-bottom: 3rem;
//         }

//         .section-title {
//           font-size: 2.2rem;
//           font-weight: 700;
//           color: #64ffda;
//           margin-bottom: 1rem;
//           position: relative;
//           display: inline-block;
//         }

//         .section-title::after {
//           content: '';
//           position: absolute;
//           left: 50%;
//           transform: translateX(-50%);
//           bottom: -10px;
//           width: 80px;
//           height: 4px;
//           background: linear-gradient(90deg, #64ffda, #a8ff78);
//           border-radius: 2px;
//         }

//         .section-subtitle {
//           color: #8892b0;
//           font-size: 1.1rem;
//           max-width: 700px;
//           margin: 0 auto;
//           line-height: 1.6;
//         }

//         /* Returns Calculation */
//         .returns-card {
//           background: rgba(17, 34, 64, 0.7);
//           border-radius: 20px;
//           padding: 3rem;
//           backdrop-filter: blur(10px);
//           border: 1px solid rgba(100, 255, 218, 0.15);
//           box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
//           margin-bottom: 3rem;
//         }

//         .returns-title {
//           color: #64ffda;
//           font-size: 1.8rem;
//           margin-bottom: 1.5rem;
//         }

//         .calculation-steps {
//           display: flex;
//           flex-direction: column;
//           gap: 1.5rem;
//           margin-top: 2rem;
//         }

//         .calculation-step {
//           display: flex;
//           align-items: flex-start;
//           gap: 1.5rem;
//           padding: 1.5rem;
//           background: rgba(255, 255, 255, 0.03);
//           border-radius: 12px;
//           border-left: 4px solid #64ffda;
//           transition: all 0.3s ease;
//         }

//         .calculation-step:hover {
//           background: rgba(100, 255, 218, 0.05);
//           transform: translateX(10px);
//         }

//         .step-number {
//           width: 40px;
//           height: 40px;
//           background: linear-gradient(135deg, #64ffda, #a8ff78);
//           border-radius: 50%;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           flex-shrink: 0;
//           color: #0a192f;
//           font-weight: 700;
//           font-size: 1.2rem;
//         }

//         .step-content h4 {
//           color: #a8ff78;
//           font-size: 1.2rem;
//           margin-bottom: 0.5rem;
//         }

//         .step-formula {
//           font-family: 'Consolas', 'Monaco', monospace;
//           color: #64ffda;
//           font-size: 1rem;
//           background: rgba(10, 25, 47, 0.5);
//           padding: 0.8rem 1rem;
//           border-radius: 8px;
//           margin: 0.5rem 0;
//           border-left: 3px solid #64ffda;
//         }

//         .step-description {
//           color: #ccd6f6;
//           font-size: 0.95rem;
//           line-height: 1.6;
//         }

//         /* Transparency Highlight */
//         .transparency-box {
//           background: linear-gradient(135deg, rgba(100, 255, 218, 0.1), rgba(168, 255, 120, 0.1));
//           border-radius: 15px;
//           padding: 2rem;
//           margin-top: 2rem;
//           border: 1px solid rgba(100, 255, 218, 0.3);
//           text-align: center;
//         }

//         .transparency-box i {
//           font-size: 2.5rem;
//           color: #64ffda;
//           margin-bottom: 1rem;
//         }

//         .transparency-box h4 {
//           color: #a8ff78;
//           font-size: 1.5rem;
//           margin-bottom: 1rem;
//         }

//         .transparency-text {
//           color: #ccd6f6;
//           max-width: 600px;
//           margin: 0 auto;
//         }

//         /* Growth Strategy */
//         .growth-section {
//           margin-bottom: 4rem;
//           animation: fadeInUp 1s ease-out 0.6s both;
//         }

//         .strategy-card {
//           background: rgba(17, 34, 64, 0.7);
//           border-radius: 20px;
//           padding: 3rem;
//           backdrop-filter: blur(10px);
//           border: 1px solid rgba(100, 255, 218, 0.15);
//           box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
//         }

//         .strategy-title {
//           color: #64ffda;
//           font-size: 1.8rem;
//           margin-bottom: 1.5rem;
//         }

//         .strategy-text {
//           color: #ccd6f6;
//           line-height: 1.8;
//           margin-bottom: 1.5rem;
//         }

//         .milestone-highlight {
//           background: linear-gradient(135deg, rgba(100, 255, 218, 0.15), rgba(168, 255, 120, 0.15));
//           border-radius: 15px;
//           padding: 2.5rem;
//           margin: 2rem 0;
//           text-align: center;
//           border: 1px solid rgba(100, 255, 218, 0.4);
//         }

//         .milestone-title {
//           color: #64ffda;
//           font-size: 1.3rem;
//           margin-bottom: 1rem;
//         }

//         .milestone-amount {
//           font-size: 3.5rem;
//           font-weight: 800;
//           color: #a8ff78;
//           margin-bottom: 0.5rem;
//           font-family: 'Consolas', 'Monaco', monospace;
//           text-shadow: 0 5px 15px rgba(168, 255, 120, 0.3);
//         }

//         .milestone-year {
//           color: #8892b0;
//           font-size: 1.1rem;
//         }

//         .milestone-text {
//           color: #ccd6f6;
//           margin-top: 1rem;
//           font-size: 0.95rem;
//         }

//         .quote-box {
//           background: rgba(100, 255, 218, 0.05);
//           padding: 1.5rem;
//           border-radius: 10px;
//           border-left: 4px solid #64ffda;
//         }

//         .quote-text {
//           color: #64ffda;
//           font-style: italic;
//           margin: 0;
//         }

//         /* Company Expertise */
//         .expertise-section {
//           margin-bottom: 4rem;
//           animation: fadeInUp 1s ease-out 0.9s both;
//         }

//         .expertise-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
//           gap: 1.5rem;
//           margin-top: 2rem;
//         }

//         .expertise-item {
//           background: rgba(255, 255, 255, 0.03);
//           border-radius: 12px;
//           padding: 1.8rem;
//           text-align: center;
//           border: 1px solid rgba(100, 255, 218, 0.1);
//           transition: all 0.3s ease;
//           transform: translateY(20px);
//           opacity: 0;
//         }

//         .expertise-item:hover {
//           transform: translateY(-5px);
//           border-color: #64ffda;
//           background: rgba(100, 255, 218, 0.05);
//         }

//         .expertise-icon {
//           width: 60px;
//           height: 60px;
//           background: rgba(100, 255, 218, 0.1);
//           border-radius: 50%;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           margin: 0 auto 1.2rem;
//         }

//         .expertise-icon i {
//           font-size: 1.8rem;
//           color: #64ffda;
//         }

//         .expertise-item h4 {
//           color: #a8ff78;
//           font-size: 1.2rem;
//           margin-bottom: 0.8rem;
//         }

//         .expertise-description {
//           color: #8892b0;
//           font-size: 0.9rem;
//         }

//         /* Why Invest Section */
//         .why-invest-section {
//           margin-bottom: 4rem;
//           animation: fadeInUp 1s ease-out 1.2s both;
//         }

//         .benefits-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
//           gap: 2rem;
//           margin-top: 2rem;
//         }

//         .benefit-card {
//           background: rgba(17, 34, 64, 0.7);
//           border-radius: 15px;
//           padding: 2rem;
//           border: 1px solid rgba(100, 255, 218, 0.1);
//           transition: all 0.3s ease;
//         }

//         .benefit-card:hover {
//           transform: translateY(-5px);
//           border-color: #64ffda;
//           box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
//         }

//         .benefit-card h4 {
//           color: #64ffda;
//           font-size: 1.3rem;
//           margin-bottom: 1rem;
//           display: flex;
//           align-items: center;
//           gap: 10px;
//         }

//         .benefit-description {
//           color: #ccd6f6;
//           line-height: 1.6;
//         }

//         /* CTA Section */
//         .cta-section {
//           text-align: center;
//           padding: 4rem 2rem;
//           background: rgba(17, 34, 64, 0.6);
//           border-radius: 20px;
//           margin: 3rem 0;
//           border: 1px solid rgba(100, 255, 218, 0.15);
//           animation: fadeInUp 1s ease-out 1.5s both;
//         }

//         .cta-title {
//           color: #64ffda;
//           margin-bottom: 1rem;
//           font-size: 2.5rem;
//         }

//         .cta-subtitle {
//           color: #ccd6f6;
//           max-width: 700px;
//           margin: 0 auto 2rem;
//           font-size: 1.2rem;
//           line-height: 1.6;
//         }

//         .cta-button {
//           display: inline-flex;
//           align-items: center;
//           gap: 15px;
//           padding: 1.3rem 4rem;
//           background: linear-gradient(90deg, #64ffda, #a8ff78);
//           color: #0a192f;
//           border: none;
//           border-radius: 12px;
//           font-size: 1.3rem;
//           font-weight: 700;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           box-shadow: 0 5px 20px rgba(100, 255, 218, 0.2);
//           text-decoration: none;
//           margin-top: 2rem;
//         }

//         .cta-button:hover {
//           transform: translateY(-5px);
//           box-shadow: 0 10px 30px rgba(100, 255, 218, 0.4);
//           letter-spacing: 1px;
//         }

//         /* Footer */
//         .investor-footer {
//           margin-top: 4rem;
//           padding-top: 2rem;
//           border-top: 1px solid rgba(100, 255, 218, 0.1);
//           text-align: center;
//           animation: fadeIn 1s ease-out 1.8s both;
//         }

//         .footer-tagline {
//           color: #64ffda;
//           font-size: 0.9rem;
//           margin-top: 1.5rem;
//           opacity: 0.8;
//         }

//         /* ===== HEADER STYLES ===== */
//         .main-header {
//           position: fixed;
//           top: 0;
//           left: 0;
//           width: 100%;
//           background: rgba(10, 25, 47, 0.95);
//           backdrop-filter: blur(10px);
//           border-bottom: 1px solid rgba(100, 255, 218, 0.15);
//           z-index: 1000;
//           padding: 1rem 2rem;
//         }

//         .header-container {
//           max-width: 2200px;
//           margin: 0 auto;
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//         }

//         .logo-link {
//           display: flex;
//           align-items: center;
//           gap: 1rem;
//         }

//         .header-logo {
//           width: 40px;
//           height: 40px;
//           background: white;
//           padding: 5px;
//           border-radius: 8px;
//         }

//         .header-brand {
//           font-size: 1.2rem;
//           font-weight: 700;
//           background: linear-gradient(90deg, #64ffda, #a8ff78);
//           -webkit-background-clip: text;
//           background-clip: text;
//           color: transparent;
//           letter-spacing: 1px;
//         }

//         .header-actions {
//           display: flex;
//           gap: 1rem;
//           align-items: center;
//         }

//         .login-btn, .signup-btn {
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//           padding: 0.7rem 1.5rem;
//           border-radius: 8px;
//           text-decoration: none;
//           font-weight: 500;
//           font-size: 0.95rem;
//           transition: all 0.3s ease;
//         }

//         .login-btn {
//           color: #64ffda;
//           border: 1px solid rgba(100, 255, 218, 0.3);
//           background: rgba(100, 255, 218, 0.05);
//         }

//         .login-btn:hover {
//           background: rgba(100, 255, 218, 0.1);
//           transform: translateY(-2px);
//         }

//         .signup-btn {
//           background: linear-gradient(90deg, #64ffda, #a8ff78);
//           color: #0a192f;
//           border: none;
//           box-shadow: 0 4px 15px rgba(100, 255, 218, 0.2);
//         }

//         .signup-btn:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 6px 20px rgba(100, 255, 218, 0.3);
//         }

//         /* Responsive Design */
//         @media (max-width: 768px) {
//           .investor-homepage {
//             padding: 1rem;
//             padding-top: 70px;
//           }
          
//           .hero-title {
//             font-size: 2.5rem;
//           }
          
//           .hero-tagline {
//             font-size: 1.1rem;
//           }
          
//           .hero-logo {
//             width: 100px;
//             height: 100px;
//           }
          
//           .trust-badges {
//             flex-direction: column;
//             align-items: center;
//             gap: 1rem;
//           }
          
//           .returns-card, .strategy-card {
//             padding: 1.5rem;
//           }
          
//           .section-title {
//             font-size: 1.8rem;
//           }
          
//           .calculation-step {
//             padding: 1.2rem;
//           }
          
//           .milestone-amount {
//             font-size: 2.5rem;
//           }
          
//           .cta-section {
//             padding: 2rem 1rem;
//           }
          
//           .cta-button {
//             padding: 1.2rem 2.5rem;
//             font-size: 1.1rem;
//           }
          
//           .main-header {
//             padding: 0.8rem 1rem;
//           }
          
//           .header-brand {
//             font-size: 1rem;
//           }
          
//           .header-logo {
//             width: 35px;
//             height: 35px;
//           }
          
//           .login-btn, .signup-btn {
//             padding: 0.6rem 1rem;
//             font-size: 0.85rem;
//           }
//         }

//         @media (max-width: 480px) {
//           .hero-title {
//             font-size: 2rem;
//           }
          
//           .section-title {
//             font-size: 1.5rem;
//           }
          
//           .calculation-step {
//             flex-direction: column;
//             text-align: center;
//           }
          
//           .step-number {
//             margin: 0 auto;
//           }
          
//           .cta-button {
//             width: 100%;
//             justify-content: center;
//           }
          
//           .expertise-grid, .benefits-grid {
//             grid-template-columns: 1fr;
//           }
          
//           .header-brand {
//             display: none;
//           }
          
//           .header-actions {
//             gap: 1rem;
//           }
          
//           .login-btn, .signup-btn {
//             padding: 0.5rem 0.8rem;
//           }
          
//           .login-btn span, .signup-btn span {
//             display: none;
//           }
          
//           .login-btn i, .signup-btn i {
//             margin-right: 1rem;
//             font-size: 1rem;
//           }
//         }
//       `}</style>
//     </>
//   );
// };

// export default HomePage;