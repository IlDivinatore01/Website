import { ConnectSection } from './connect.model';

// In-memory store for demonstration.
// Replace placeholder URLs and details with your actual information.
const connectDB: ConnectSection = {
  socialMedia: [
    {
      id: 'sm-001',
      name: 'GitHub',
      url: 'https://github.com/IlDivinatore01', // Replace with your GitHub URL
      type: 'social',
      icon: 'github.svg', // Placeholder for icon identifier
      description: 'My code repositories and contributions.'
    },
    {
      id: 'sm-002',
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/simone-miglio2001', // Replace with your LinkedIn URL
      type: 'social',
      icon: 'linkedin.png', // Placeholder for icon identifier
      description: 'My professional network profile.'
    },
    {
      id: 'sm-003',
      name: 'Mastodon',
      url: 'https://poliversity.it/@simonemiglio', // Replace with your Mastodon URL if you have one
      type: 'social',
      icon: 'mastodon.svg', // Placeholder for icon identifier
      description: 'My presence on the Fediverse.'
    },
    {
      id: 'sm-004',
      name: 'X (formerly Twitter)',
      url: 'https://x.com/simo_m2001', // Replace with your Twitter URL
      type: 'social',
      icon: 'twitter.png', // Placeholder for icon identifier
      description: 'Follow me for updates and thoughts.'
    },
    {
      id: 'sm-005',
      name: 'Bluesky',
      url: 'https://bsky.app/profile/simonemiglio.eu', // Replace with your Bluesky profile URL
      type: 'social',
      icon: 'bluesky.png', // Placeholder for icon identifier
      description: 'My presence on Bluesky.'
    },
    {
      id: 'sm-006',
      name: 'GitLab',
      url: 'https://gitlab.com/IlDivinatore01', // Replace with your GitLab URL
      type: 'social',
      icon: 'gitlab.png', // Placeholder for icon identifier
      description: 'My GitLab profile for code collaboration.'
    },
    {
      id: 'sm-007',
      name: 'Lemmy',
      url: 'https://feddit.it/u/simonemiglio', // Replace with your Lemmy profile URL
      type: 'social',
      icon: 'lemmy.png', // Placeholder for icon identifier
      description: 'My Lemmy profile for community discussions.'
    },
    {
      id: 'sm-008',
      name: 'Pixelfed',
      url: 'https://pixelfed.uno/simonemiglio', // Replace with your Pixelfed profile URL
      type: 'social',
      icon: 'pixelfed.png', // Placeholder for icon identifier
      description: 'My Pixelfed profile for photo sharing.'
    }
  ],
  messagingApps: [
    {
      id: 'msg-001',
      name: 'Email',
      url: 'mailto:simone.miglio@proton.me', // Replace with your email
      type: 'messaging',
      icon: 'email.png', // Placeholder for icon identifier
      description: 'Direct email contact.'
    },
    {
      id: 'msg-002',
      name: 'Signal',
      // Signal typically uses phone numbers or specific invite links.
      // Provide a relevant link or contact instruction.
      url: 'https://signal.me/#eu/u_MPzLFbz1-LBPCjpud7vBxxN8L8qKtN30BLwtNVcB7KrP4F2_FNgrG9iBdWjy7m', // Example: Link to Signal download/info page
      type: 'messaging',
      description: 'Contact me securely on Signal.',
      icon: 'signal.svg' // Placeholder for icon identifier
    },
    {
      id: 'msg-003',
      name: 'Matrix',
      url: 'https://matrix.to/#/@osvaldopaniccia:matrix.org', // Replace with your Matrix ID
      type: 'messaging',
      icon: 'matrix.svg', // Placeholder for icon identifier
      description: 'Decentralized, encrypted chat.'
    },
    {
      id: 'msg-004',
      name: 'Simplex',
      // Simplex often uses QR codes or specific group invite links.
      url: 'https://simplex.chat/contact#/?v=2-7&smp=smp%3A%2F%2Fhejn2gVIqNU6xjtGM3OwQeuk8ZEbDXVJXAlnSBJBWUA%3D%40smp16.simplex.im%2Ftr9szsRFYnjHxSpjba6dWbU5C-BBhpx4%23%2F%3Fv%3D1-3%26dh%3DMCowBQYDK2VuAyEAslnpkPTywBb-imr7dzIkgQ1NX8EKRYCrlWWJGO6PCSg%253D%26srv%3Dp3ktngodzi6qrf7w64mmde3syuzrv57y55hxabqcq3l5p6oi7yzze6qd.onion', // Example: Link to Simplex main page
      type: 'messaging',
      description: 'Private and secure messaging with Simplex.',
      icon: 'simplex.svg' // Placeholder for icon identifier
    },
    {
      id: 'msg-005',
      name: 'Keyoxide',
      // Link to your public PGP key (e.g., on a keyserver, Keybase, or your site).
      url: 'https://keyoxide.org/hkp/simone.miglio@proton.me', // Replace with link to your PGP key
      type: 'messaging',
      description: 'Verify my identity and public keys.',
      icon: 'keyoxide.png' // Placeholder for icon identifier
    },
    {
      id: 'msg-006',
      name: 'Orcid',
      url: 'https://orcid.org/0009-0000-6601-135X', // Replace with your ORCID link
      type: 'messaging',
      icon: 'orcid.png', // Placeholder for icon identifier
      description: 'My ORCID profile for academic publications.'
    },
    {
      id: 'msg-007',
      name: 'Telegram',
      url: 'https://t.me/IlDivinatore01a', // Replace with your Telegram link
      type: 'messaging',
      icon: 'telegram.png', // Placeholder for icon identifier
      description: 'Contact me on Telegram.'
    },
    {
      id: 'msg-008',
      name: 'Discord',
      url: 'https://discord.gg/v2qUquuk', // Replace with your Discord server link
      type: 'messaging',
      icon: 'discord.png', // Placeholder for icon identifier
      description: 'Add me on Discord for discussions.'
    },
    {
      id: 'msg-009',
      name: 'Session',
      url: '0581b59c9e7c7fd06f52502cbb120fe1b7fd88117b87cd1cd7c6042a51c4a4756a', // Replace with your Session ID
      type: 'messaging',
      icon: 'session.png', // Placeholder for icon identifier
      description: 'Click to copy my Account ID and start chatting.'
    },
    {
      id: 'msg-010',
      name: 'Threema',
      url: 'https://threema.id/9682UZ6Y', // Replace with your Threema link
      type: 'messaging',
      icon: 'threema.svg', // Placeholder for icon identifier
      description: 'Contact me on Threema.'
    },
    {
      id: 'msg-011',
      name: 'Wire',
      url: 'https://account.wire.com/user-profile/?id=635c1b2d-15a1-46ee-9115-ce09de7b53cb@wire.com', // Replace with your Wire link
      type: 'messaging',
      icon: 'wire.png', // Placeholder for icon identifier
      description: 'Chat with me on Wire.'
    },
    {
      id: 'msg-012',
      name: 'PGP Key',
      url: 'gpg --keyserver keys.openpgp.org --search-keys "simone.miglio@proton.me"', // Replace with link to your PGP key
      type: 'messaging',
      icon: 'pgp.svg', // Placeholder for icon identifier
      description: 'Click to copy the command to verify my PGP key.'
    }
  ]
};

export const getConnectDataHandler = async () => {
  return connectDB;
};