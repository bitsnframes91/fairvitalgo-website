type PlatformStatus = 'released' | 'implemented' | 'verify';
interface SiteConfig {
  name: string;
  domain: string;
  appUrl: string;
  appStoreUrl: string | null;
  googlePlayUrl: string | null;
  supportEmail: string | null;
  companyName: string | null;
  legalAddress: string | null;
  legalContactEmail: string | null;
  privacyContactEmail: string | null;
  socialLinks: Record<string, string>;
  platforms: { ios: { status: PlatformStatus }; android: { status: PlatformStatus } };
  approvals: { legal: boolean; externalDeletion: boolean; production: boolean };
}
export const siteConfig: SiteConfig = {
  name: 'FairVital Go',
  domain: 'https://fairvitalgo.de',
  appUrl: 'https://fairvitalgo.lovable.app',
  appStoreUrl: 'https://apps.apple.com/ye/app/fairvitalgo/id6822432596',
  googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.fairvital.vivohealth&pcampaignid=web_share',
  supportEmail: 'service@fairvital.com',
  companyName: 'Fairvital B.V.',
  legalAddress: 'Eurode Park 1-39, 6461 KB Kerkrade, Niederlande',
  legalContactEmail: 'info@fairvital.com',
  privacyContactEmail: 'service@fairvital.com',
  socialLinks: {},
  platforms: { ios: { status: 'implemented' }, android: { status: 'implemented' } },
  approvals: { legal: false, externalDeletion: false, production: false },
};
