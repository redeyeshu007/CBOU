export const ROUTES = {
  HOME: '/',
  ABOUT_UNION: '/about-union',
  ACHIEVEMENTS: '/achievements',
  WHAT_WE_OPPOSE: '/what-we-oppose',
  WHAT_WE_DEMAND: '/what-we-demand',
  OUR_STRUCTURE: '/our-structure',
  OUR_STRUGGLES: '/our-struggles',
  LEADERS: '/leaders',
  OFFICE_BEARERS: '/office-bearers',
  CIRCULARS: '/circulars',
  SERVICE_CONDITIONS: '/service-conditions',
  GROUP_MEDICAL_INSURANCE: '/group-medical-insurance',
  LEAVE_RULES: '/leave-rules',
  OTHER_SERVICE_CONDITIONS: '/other-service-conditions',
  BANKING_NEWS: '/banking-news',
  LEGAL_NEWS: '/legal-news',
  VIDEOS_AND_PHOTOS: '/videos-and-photos',
  PRIVACY_POLICY: '/privacy-policy',
  JOURNALS_BANK_FLAG: '/journals-bank-flag',
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];
