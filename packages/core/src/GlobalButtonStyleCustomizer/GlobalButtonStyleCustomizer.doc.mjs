export const docs = {
  name: 'GlobalButtonStyleCustomizer',
  displayName: 'Global Button Style Customizer',
  group: 'Site Styles, Publishing & SEO',
  category: 'site-styles-publishing-seo',
  keywords: ['button-style', 'theme', 'pill', 'square', 'underline', 'hover', 'form-field'],
  usage: {
    description:
      'Theme panel styling primary, secondary, and tertiary button shapes (pill, square, underline), border weight, hover fill behavior, and matching form field styles.',
    bestPractices: [
      { guidance: true, description: 'Keep button shape and form field style visually aligned so CTAs and inputs share cohesive corner geometry.' },
      { guidance: false, description: 'Use 0px border weight with `outline` hover fill on low-contrast surfaces.' },
    ],
    accessibility: [
      {
        name: 'Tier Tabs & Pressed Style Groups',
        criterion: '4.1.2 Name, Role, Value',
        requirement: 'Tier selector uses `role="tablist"`, style buttons expose `aria-pressed`, and border weight slider carries an `aria-label`.',
        description: 'Ensures full keyboard control over global button and form styling.',
      },
    ],
  },
  props: [
    { name: 'value', type: 'GlobalButtonStyleConfig', defaultValue: 'undefined', description: 'Controlled button and form style configuration.' },
    { name: 'defaultValue', type: 'GlobalButtonStyleConfig', defaultValue: 'pill / 1px / solid / glass', description: 'Initial style config when uncontrolled.' },
    { name: 'onChange', type: '(next: GlobalButtonStyleConfig) => void', defaultValue: 'undefined', description: 'Fired when any button or form style option changes.' },
  ],
};

export default docs;
