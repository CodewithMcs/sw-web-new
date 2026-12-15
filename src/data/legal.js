import { site, addressText } from './site'

// Plain-language legal pages (English). They describe how this website
// actually works today; have them reviewed by a legal adviser, and update
// them if the site starts collecting data on a server or adds analytics.
export const legalUpdated = '15 December 2026'

export const legal = {
  privacy: {
    path: '/privacy/',
    title: 'Privacy Policy',
    description: `How ${site.name} handles personal information shared through this website.`,
    sections: [
      ['Who we are', [`${site.name} is a casting and talent connection brand. You can reach us at ${site.email}, ${site.phone}, or ${addressText}.`]],
      ['What this website collects', [
        'This website has no user accounts and does not keep the details you type into the contact form in a database.',
        'When you press “Send Inquiry”, the details you enter — your name, email address, optional phone number, inquiry type and message — are sent securely from our website host (Vercel) through our email provider (Resend) to our team’s inbox, so that we can reply to you. If you choose WhatsApp or email instead, your browser prepares the message in that app and nothing is sent until you press send there.',
        'The site keeps one small setting in your browser’s session storage so the short opening animation plays only once per visit. It does not use advertising or analytics cookies.',
      ]],
      ['How we use your information', [
        'We use the information you send us only to reply to your inquiry and to discuss casting, talent or collaboration opportunities with you. We do not sell your personal information.',
      ]],
      ['Third-party services', [
        'Messages sent through our website host, our email provider, WhatsApp or email are also handled by those services under their own privacy policies.',
        'This website loads fonts from Google Fonts and demo photography from Unsplash, and it is hosted on Vercel, which may record technical information such as IP address and browser type for security and performance.',
        'Links to Instagram and Shinewoods (shinewoods.com) take you to separate websites with their own privacy policies.',
      ]],
      ['How long we keep information', ['We keep messages for as long as needed to handle your inquiry and any resulting collaboration, or as required by law.']],
      ['Your choices and rights', ['You can ask us to access, correct or delete the personal information you have sent us by contacting us using the details above.']],
      ['Young artists', ['If you are under 18, please contact us together with a parent or guardian.']],
      ['Changes to this policy', ['We may update this policy when the website changes. The date at the top shows the latest version.']],
    ],
  },
  terms: {
    path: '/terms/',
    title: 'Terms & Conditions',
    description: `The terms for using the ${site.name} website.`,
    sections: [
      ['Using this website', [`By using this website you agree to these terms. If you do not agree, please do not use the site.`]],
      ['Our services', [
        'Information on this website describes our casting, talent and collaboration services in general terms. Sending an inquiry does not guarantee an audition, a role, representation or any other engagement; any work together is agreed separately.',
      ]],
      ['Illustrative content', [
        'Photographs on this website are stock photography used for illustration. They do not show our clients, artists or specific projects unless clearly stated.',
      ]],
      ['Shinewoods and other websites', [
        'Links to Shinewoods (shinewoods.com), Instagram, WhatsApp and other websites are provided for convenience. Those websites are governed by their own terms and policies.',
      ]],
      ['Intellectual property', [
        `The text, design and branding of this website belong to ${site.name}. Stock photographs belong to their respective owners and are used under their licences. Please do not copy or reuse site content without permission.`,
      ]],
      ['Acceptable use', ['Please do not misuse the website, send false information or unsolicited bulk messages, or try to interfere with how the website works.']],
      ['No warranty', ['We aim to keep information accurate and up to date, but the website is provided “as is”, and to the extent permitted by law we are not liable for losses arising from its use.']],
      ['Changes to these terms', ['We may update these terms from time to time. The date at the top shows the latest version.']],
    ],
  },
}
