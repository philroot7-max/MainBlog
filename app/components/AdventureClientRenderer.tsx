'use client'

import dynamic from 'next/dynamic'

// Dynamic imports for unique adventure types
const EmailHeaderAnalyzer = dynamic(() => import('./adventures/EmailHeaderAnalyzer'))
const PasswordStrengthChallenge = dynamic(() => import('./adventures/PasswordStrengthChallenge'))
const USBFileAnalyzer = dynamic(() => import('./adventures/USBFileAnalyzer'))
const WiFiSecuritySimulator = dynamic(() => import('./adventures/WiFiSecuritySimulator'))
const TrustRiskAssessment = dynamic(() => import('./adventures/TrustRiskAssessment'))
const AdventureWrapper = dynamic(() => import('./AdventureWrapper'))

function saveAdventureScore(id: string, adventureTitle: string, score: number) {
  if (typeof window !== 'undefined') {
    const saved = JSON.parse(localStorage.getItem('adventureHighScores') || '[]')
    saved.push({ adventureId: id, adventureTitle, score, date: new Date().toISOString() })
    localStorage.setItem('adventureHighScores', JSON.stringify(saved))
    
    const completed = JSON.parse(localStorage.getItem('adventureCompleted') || '[]')
    if (!completed.includes(id)) {
      completed.push(id)
      localStorage.setItem('adventureCompleted', JSON.stringify(completed))
    }
  }
}

export default function AdventureClientRenderer({ id, adventure }: { id: string; adventure: any }) {
  // Route to specific adventure puzzle types
  const onComplete = (score: number) => saveAdventureScore(id, adventure.title, score)
  
  switch (id) {
    case '1':
      // The Suspicious Email - Email Header Analysis
      return <EmailHeaderAnalyzer onComplete={onComplete} />
    
    case '2':
      // The Breached Password - Password Challenge
      return <PasswordStrengthChallenge onComplete={onComplete} />
    
    case '3':
      // The USB Drop - File Analyzer
      return <USBFileAnalyzer onComplete={onComplete} />
    
    case '4':
      // The Public WiFi Dilemma - WiFi Security
      return <WiFiSecuritySimulator onComplete={onComplete} />
    
    case '5':
      // The Insider Request - Trust Risk Assessment
      return <TrustRiskAssessment onComplete={onComplete} />
    
    default:
      // For remaining adventures, use interactive story
      return <AdventureWrapper adventure={adventure} />
  }
}
