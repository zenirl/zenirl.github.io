const campaign = new URLSearchParams(window.location.search).get('campaign');
const storeLink = document.querySelector('#memory-buzz .play-link');

if (campaign === 'memory_buzz_x_pattern' && storeLink) {
  const destination = new URL(storeLink.href);
  const referral = new URLSearchParams({
    utm_source: 'x',
    utm_medium: 'organic_social',
    utm_campaign: campaign,
  });

  for (const [key, value] of referral) {
    destination.searchParams.set(key, value);
  }
  destination.searchParams.set('referrer', referral.toString());
  storeLink.href = destination.href;
}
