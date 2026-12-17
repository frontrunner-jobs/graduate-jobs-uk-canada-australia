// What this list asks the Frontrunner Jobs API for, and how it shows it. update.mjs reads this.
// The API's vocabulary: https://jobsfrontrunner.com/api/v1
export default {
  name: 'graduate-jobs-uk-canada-australia',
  // utm_campaign on every link, so sign-ups from this list are counted as this list.
  campaign: 'graduate-jobs-uk-canada-australia',
  // Entry-level roles (graduate, junior and intern), one table per country, posted in the
  // last 14 days, newest first.
  sections: [
    { heading: 'United Kingdom', searches: [{ place: 'United Kingdom', level: 'entry', since: '14', sort: 'new' }], maxRows: 150 },
    { heading: 'Canada', searches: [{ place: 'Canada', level: 'entry', since: '14', sort: 'new' }], maxRows: 150 },
    { heading: 'Australia', searches: [{ place: 'Australia', level: 'entry', since: '14', sort: 'new' }], maxRows: 150 },
  ],
  maxPages: 7,
  columns: ['company', 'title', 'place', 'salary', 'posted', 'link'],
  empty: 'No open roles right now. The list updates every 6 hours.',
};
