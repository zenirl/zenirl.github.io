const campaign = new URLSearchParams(window.location.search).get('campaign');
const source = new Map([
  ['memory_buzz_x_pattern', 'x'],
  ['memory_buzz_ig_pattern', 'instagram'],
  ['memory_buzz_tt_pattern', 'tiktok'],
]).get(campaign);
const storeLink = document.querySelector('#memory-buzz .play-link');

if (source && storeLink) {
  const destination = new URL(storeLink.href);
  const referral = new URLSearchParams({
    utm_source: source,
    utm_medium: 'organic_social',
    utm_campaign: campaign,
  });

  for (const [key, value] of referral) {
    destination.searchParams.set(key, value);
  }
  destination.searchParams.set('referrer', referral.toString());
  storeLink.href = destination.href;
}
