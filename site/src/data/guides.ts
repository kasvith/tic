import type { NoteColor, Task } from '../components/Note.astro';

// The how-to guides (src/pages/guides/), and the same text for /llms-full.txt. Each one
// answers a question people actually search for (Search Console), straight answer first, then the
// honest workarounds, then Tic. Every claim about another app is checked against Apple's own guides
// or the app itself; leave out anything that can't be confirmed.

export interface GuideSection {
  heading: string;
  body?: string[];
  steps?: string[];
  /** What to try when the steps don’t work. */
  tip?: string;
  /** A link shown after the section's text. */
  link?: { href: string; label: string };
}

export interface Guide {
  slug: string;
  /** Short name for the footer, and which of its groups the guide sits in. */
  short: string;
  group: 'notes' | 'agents' | 'sync';
  /** One line under the title on /guides/. */
  blurb: string;
  title: string;
  description: string;
  h1: string;
  /** The short answer at the top — the one paragraph a searcher needs. */
  answer: string;
  /** What follows the answer, before the first section. */
  intro?: string;
  published: string;
  modified: string;
  sections: GuideSection[];
  /** An optional comparison table: a header row, then rows of cells. */
  table?: { heading: string; head: string[]; rows: string[][] };
  /** The closing pitch for Tic, with a note mock beside it. */
  tic: { heading: string; body: string[]; note: { title: string; icon?: string; color: NoteColor; tasks: Task[] } };
  faqs: { q: string; a: string }[];
  /** Comparison pages (by slug) that link back to this guide. */
  compare: string[];
}

// Text here can use **bold**, `code` and [[Key]] for a key; keys pressed together sit side by side: [[Shift]] [[Tab]].
export const html = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`(.+?)`/g, (_, c) => `<code${c.length < 40 ? ' class="nw"' : ''}>${c}</code>`)
    .replace(/\[\[(.+?)\]\]/g, '<kbd>$1</kbd>');
/** A heading that never breaks inside to-do or full-screen. */
export const tidy = (text: string) => text.replace(/to-do|full-screen/g, '<span class="nw">$&</span>');
export const plain = (text: string) => text.replace(/\]\] \[\[/g, '-').replace(/\[\[|\]\]|\*\*|`/g, '');

const FREE = 'Tic is free and open source, with no account. It needs macOS 14 or later and a Mac with Apple silicon.';

export const guides: Guide[] = [
  {
    slug: 'stickies-checkboxes',
    short: 'Checkboxes in Stickies',
    group: 'notes',
    blurb: 'Stickies doesn’t have any. Here are three ways around that, starting with a box you can copy and paste.',
    title: 'Add checkboxes in Stickies on Mac, or get ones you can tick | Tic',
    description:
      'Stickies on Mac has no checkboxes you can click. Two ways to make a checklist anyway, step by step, and Tic, a free sticky-note app where every line ticks off.',
    h1: 'How to add checkboxes in Stickies on Mac',
    answer:
      'Stickies has no checkboxes. What you can do is put a ☐ at the start of each line and swap it for a ☑ when it’s done. It looks like a checklist, but clicking a box does nothing.',
    intro:
      'If that’s enough for you, it takes a few seconds. If you want boxes that tick, use Apple Notes, which is already on your Mac, or Tic, the free sticky-note app I make.',
    published: '2026-10-27',
    modified: '2026-12-27',
    // This guide has its own page, pages/guides/stickies-checkboxes.astro, which places these around its pictures.
    sections: [
      {
        heading: '1. Paste a ☐ into your note',
        body: [
          'The quickest way is to copy a box, ☐ or ☑, and paste it in:',
          'Paste one at the start of each line. When you finish something, replace its ☐ with a ☑.',
          'Next time, you can get them from your Mac instead:',
        ],
        steps: [
          'Click in the note where the box should go.',
          'Press [[Control]] [[Command]] [[Space]]. The Character Viewer opens.',
          'Search for **ballot**, as in voting. “Checkbox” is what you’d expect, but this is the name the symbol goes by.',
          'Click ☐ and it appears in your note. ☑ is in the same results.',
        ],
      },
      {
        heading: '2. Teach your Mac to type ☐',
        body: [
          'Pasting is fine for five lines and tiring for twenty. macOS can swap a short code for the box while you type. I use **cbx** here because no real word looks like it, but any code works.',
        ],
        steps: [
          'Copy a box: ☐',
          'Open System Settings, choose **Keyboard**, then click **Text Replacements**.',
          'Click **+**. Type **cbx** under Replace and paste the box under With.',
          'In Stickies, type **cbx** and press [[Space]]. It turns into ☐.',
        ],
        tip: '**Nothing happens in Stickies?** Click in a note, then open Edit › Substitutions and make sure Text Replacement is ticked.',
      },
      {
        heading: '3. Use an app with real checkboxes',
        body: [
          'The first two ways share a problem. To your Mac, ☐ is just another letter, so ticking something off means deleting one character and adding another. Finished lines also stay where they are, and by Friday it’s hard to see what’s left.',
          'Two free apps handle this better. Pick by where you want to see the list.',
        ],
      },
      {
        heading: 'On your iPhone too: Apple Notes',
        body: [
          'It’s already on your Mac. Press [[Shift]] [[Command]] [[L]] in a note and each line gets a box you can click. Your lists sync through iCloud. To keep one in view, double-click the note to open it in its own window, then choose Window › Keep on Top.',
        ],
      },
    ],
    table: {
      heading: 'Three ways to do it',
      head: ['Three ways to do it', 'Good for', 'Boxes tick when you click them'],
      rows: [
        ['Paste a ☐ into your note', 'One list, right now', 'No'],
        ['Teach your Mac to type ☐', 'Lists you make often', 'No'],
        ['Use an app with real checkboxes', 'Lists you tick off every day', 'Yes'],
      ],
    },
    tic: {
      heading: 'On your desktop, like Stickies: Tic',
      body: [
        'This is the one I make. It’s a sticky note where every line has a checkbox. Click a few to see.',
        'You can hide finished tasks or clear them in one click, and pin a list so it stays above your other windows. There’s no iPhone app, so if you need your list on your phone, go with Notes.',
        FREE,
      ],
      note: {
        title: 'Before the weekend',
        color: 'yellow',
        tasks: [
          { t: 'Reply to Sam', done: true },
          { t: 'Book the car service' },
          { t: 'Pack for the trip' },
          { t: 'Chargers', l: 1, done: true },
          { t: 'Passport', l: 1 },
        ],
      },
    },
    faqs: [
      {
        q: 'Can I make a bulleted list in Stickies instead?',
        a: 'Yes. Press [[Option]] [[Tab]] and type your first item, then [[Return]] for the next. [[Tab]] at the start of a line indents it. Press [[Return]] twice to finish the list.',
      },
      {
        q: 'Can a Stickies note stay on top of other windows?',
        a: 'Yes. Click the note and choose Window › Float on Top. It applies to that note only, so repeat it for any others.',
      },
      {
        q: 'Can I move my Stickies lists into Tic?',
        a: 'Not automatically. Make a list with [[Command]] [[N]], then paste your lines in one at a time.',
      },
      {
        q: 'Can I cross out a line when it’s done?',
        a: 'On macOS 27, yes. Select the line and choose Font › Strikethrough. The text gets a line through it and stays in the note.',
      },
      {
        q: 'Can I type a ticked box too?',
        a: 'Yes. Add a second text replacement, such as **cbd** with ☑ under With. Then one code gives you an empty box and the other a ticked one.',
      },
      {
        q: 'Is there a keyboard shortcut for a checkbox?',
        a: 'Not in Stickies. In Apple Notes it’s [[Shift]] [[Command]] [[L]], and every line you type after that gets a box you can click.',
      },
    ],
    compare: ['stickies'],
  },
  {
    slug: 'to-do-list-on-mac-desktop',
    short: 'To-do list on the desktop',
    group: 'notes',
    blurb: 'Add the Reminders widget, or pin a note that stays in front of your windows.',
    title: 'How to add a to-do list widget or note to your Mac desktop | Tic',
    description:
      'Put a to-do list on your Mac desktop with a Reminders widget, step by step, or with a note that stays above your windows. Tic, Stickies and Notes compared.',
    h1: 'How to put a to-do list on your Mac desktop',
    answer:
      'Add a Reminders widget. Control-click the desktop, choose **Edit Widgets**, search for Reminders and click the one you like. You can tick things off right there.',
    intro:
      'There’s one catch: your windows cover it. To keep a list in view while you work, use a note that stays in front of them. Notes and Stickies can do that, and so can Tic, the free sticky-note app I make.',
    published: '2026-10-27',
    modified: '2026-12-27',
    // Its page is pages/guides/to-do-list-on-mac-desktop.astro, which places these around its pictures.
    sections: [
      {
        heading: '1. Add a to-do list widget',
        body: [
          'Start here if you’re on macOS 14 Sonoma or later. There’s nothing to install, and your list can have due dates and show up on your iPhone too.',
        ],
        steps: [
          'Control-click the wallpaper and choose **Edit Widgets**.',
          'Search for **Reminders**. Click a widget to add it, or drag it to the spot you want.',
          'Click **Done**.',
        ],
        tip: '**Can’t see it behind your windows?** Click the wallpaper and they move out of the way.',
      },
      {
        heading: 'Showing the wrong list?',
        body: [
          'Control-click the widget and choose Edit, the one followed by the widget’s name. Click the highlighted list and pick another. The same menu makes the widget bigger or smaller.',
        ],
      },
      {
        heading: '2. Float a checklist from Notes',
        body: [
          'A widget stays behind your windows. A note in its own window doesn’t have to, and Notes has real checkboxes. It syncs with your iPhone through iCloud as well.',
        ],
        steps: [
          'In a note, press [[Shift]] [[Command]] [[L]]. Each line you type gets a box you can click.',
          'Double-click the note in the notes list. It opens in its own window.',
          'Choose Window › **Keep on Top**.',
        ],
      },
      {
        heading: '3. Use Stickies for a plain list',
        body: [
          'Stickies is already on your Mac too. Type your list in a note, then choose Window › **Float on Top** and that note stays in front.',
          'It’s only text, though. There’s nothing to click when you finish something. Delete the line, or on macOS 27 select it and choose Font › Strikethrough to cross it out.',
        ],
        link: { href: '/guides/stickies-checkboxes/', label: 'How to add checkboxes in Stickies' },
      },
    ],
    table: {
      heading: 'Four ways to do it',
      head: ['Four ways to do it', 'Good for', 'Boxes you can click', 'Stays in front', 'On your iPhone'],
      rows: [
        ['Add a to-do list widget', 'Things with a due date', 'Yes', 'No', 'Yes'],
        ['Float a checklist from Notes', 'A list inside a longer note', 'Yes', 'Yes', 'Yes'],
        ['Use Stickies for a plain list', 'A quick reminder to yourself', 'No', 'Yes', 'No'],
        ['Pin a list with Tic', 'Lists you look at all day', 'Yes', 'Yes', 'No'],
      ],
    },
    tic: {
      heading: '4. Pin a list with Tic',
      body: [
        'This is the one I make. Every list is a small note on your desktop, and every line has a checkbox. Click the pin and the note stays in front of your windows. The one here works, so tick a few.',
        'Your notes come back where you left them after a restart. It’s an app and not a widget, and it has no due dates or iPhone app. If you need those, go with Reminders.',
        FREE,
      ],
      note: {
        title: 'Today',
        color: 'blue',
        tasks: [
          { t: 'Send the invoice', done: true },
          { t: 'Review the pull request' },
          { t: 'Call the plumber' },
        ],
      },
    },
    faqs: [
      {
        q: 'Why isn’t my widget showing on the desktop?',
        a: 'Open System Settings › Desktop & Dock and find Widgets. Next to Show Widgets, turn on On Desktop, and In Stage Manager if you use it.',
      },
      {
        q: 'How do I put a to-do list on my Mac’s home screen?',
        a: 'On a Mac, the home screen is the desktop, so any of these four ways will do it. The widget is the closest to what you have on an iPhone.',
      },
      {
        q: 'Can I see the same list on another Mac?',
        a: 'Yes. Reminders and Notes sync through iCloud. Tic can sync the lists you choose through a folder you already share, such as iCloud Drive or Dropbox.',
      },
      {
        q: 'Why does my widget look grey?',
        a: 'macOS can fade widgets while you work in an app. To keep them in full colour, open System Settings › Desktop & Dock, find Widgets and set Dim widgets on desktop to Never.',
      },
      {
        q: 'Can I use the to-do widget from my iPhone?',
        a: 'Yes, if both use the same Apple Account and your iPhone is nearby or on the same Wi-Fi. Turn on iPhone widgets in System Settings › Desktop & Dock, and they join the others under Edit Widgets.',
      },
      {
        q: 'Which of these are free?',
        a: 'All of them. Reminders, Notes and Stickies come with your Mac, and Tic is free and open source.',
      },
    ],
    compare: ['stickies', 'apple-reminders'],
  },
  {
    slug: 'keep-stickies-on-desktop-mac',
    short: 'Make Stickies stay put',
    group: 'notes',
    blurb: 'Get your notes back after a restart, and keep one in front of everything else.',
    title: 'How to make Stickies stay on your Mac desktop | Tic',
    description:
      'Stickies notes vanish when the app closes, and other windows cover them. How to bring them back at login, keep them on top, and show them on every desktop.',
    h1: 'How to make Stickies stay on your Mac desktop',
    answer:
      'Keep Stickies open. Its notes only show while the app is running, so add it to your login items and they’ll be there every time you start your Mac.',
    intro:
      'If your notes keep getting buried under windows, choose Window › **Float on Top** as well. Here’s how to do both, plus two settings that make notes seem to wander off.',
    published: '2026-12-27',
    modified: '2026-12-27',
    sections: [
      {
        heading: 'Bring your notes back after a restart',
        body: [
          'Nothing is lost when Stickies closes. It saves as you type, and your notes come back as soon as it opens. A login item makes that happen by itself.',
        ],
        steps: [
          'Open System Settings, click **General**, then **Login Items & Extensions**. On macOS 14 it’s called Login Items.',
          'Click the add button below the list of items that open at login.',
          'Choose **Stickies** in your Applications folder and click **Add**.',
        ],
      },
      {
        heading: 'Keep a note in front of other windows',
        body: [
          'You set this one note at a time, so do it for each note you want to keep in view.',
        ],
        steps: [
          'Click the note.',
          'Choose Window › **Float on Top**, or press [[Option]] [[Command]] [[F]].',
        ],
        tip: '**Working in full screen?** Float on Top doesn’t reach there, but there are ways around it.',
        link: { href: '/guides/sticky-note-over-full-screen-app/', label: 'Keep a note on top of a full-screen app' },
      },
      {
        heading: 'See your notes on every desktop',
        body: [
          'If you use more than one desktop, Stickies can show up on all of them.',
        ],
        steps: [
          'With Stickies open, Control-click its icon in the Dock.',
          'Choose Options, then **All Desktops** below Assign To.',
        ],
      },
      {
        heading: 'Stop notes sliding away when you click the wallpaper',
        body: [
          'On macOS 14 or later, clicking the wallpaper moves your windows aside, and your notes can go with them. Click it again and they come back. To turn that off:',
        ],
        steps: [
          'Open System Settings and click **Desktop & Dock**.',
          'Set **Click wallpaper to show desktop** to **Only in Stage Manager**. Older versions of macOS call it “Click wallpaper to reveal desktop”.',
        ],
      },
    ],
    tic: {
      heading: 'For to-do lists: Tic',
      body: [
        'If the note you keep losing is a to-do list, try the app I make. Every line has a checkbox, and each list comes back in the same spot after a restart. Tick a few here to see.',
        'Like Stickies, it has to be running, so turn on Launch at Login in its settings. Click a list’s pin to keep it in front of your other windows.',
        FREE,
      ],
      note: {
        title: 'This week',
        color: 'green',
        tasks: [
          { t: 'Pay the electricity bill', done: true },
          { t: 'Book the dentist' },
          { t: 'Plan Friday’s demo' },
          { t: 'Slides', l: 1, done: true },
          { t: 'Practice run', l: 1 },
        ],
      },
    },
    faqs: [
      {
        q: 'Why do my Stickies keep disappearing?',
        a: 'Usually because Stickies has closed or another window is covering the note. Open Stickies again to bring your notes back, and choose Window › Float on Top to keep one in front.',
      },
      {
        q: 'How do I hide a note without deleting it?',
        a: 'Double-click its title bar and it shrinks to a thin bar. Stay away from the box in the top-left corner, because that one deletes the note.',
      },
      {
        q: 'Can I keep a to-do list on my Mac desktop?',
        a: 'Yes. Add a Reminders widget, or use an app like Tic, where each list is a note on the desktop with a checkbox on every line.',
      },
      {
        q: 'Can I see through a note that’s in the way?',
        a: 'Yes. Click it and choose Window › Translucent, or press [[Option]] [[Command]] [[T]].',
      },
      {
        q: 'How do I shrink all my notes at once?',
        a: 'Choose Window › Collapse All, or press [[Option]] [[Command]] [[M]]. Each note becomes a thin bar that shows its first line.',
      },
      {
        q: 'Can new notes start with the look I like?',
        a: 'Yes. Set up one note with the colour and text style you want, click it, then choose Window › Use as Default.',
      },
    ],
    compare: ['stickies'],
  },
  {
    slug: 'sync-stickies-between-macs',
    short: 'Sync Stickies',
    group: 'sync',
    blurb: 'They can’t, but there are two good ways to see your notes on the other Mac.',
    title: 'Can Stickies sync between Macs? | Tic',
    description:
      'Stickies on Mac keeps its notes on one Mac, with no iCloud sync. How to get your notes onto another Mac, why the iCloud Drive trick goes wrong, and sticky notes that do sync.',
    h1: 'Can Stickies sync between two Macs?',
    answer:
      'No. Stickies keeps its notes on the Mac you wrote them on, and it has no iCloud setting. A note on your MacBook never shows up on your iMac.',
    intro:
      'You can copy your notes into Apple Notes, which does sync. Or keep your lists in Tic, the free sticky-note app I make, and choose which ones you want on both Macs.',
    published: '2026-11-06',
    modified: '2026-12-27',
    sections: [
      {
        heading: 'Copy your notes into Apple Notes',
        body: [
          'Stickies can send everything to Notes in one go, and Notes syncs through iCloud. They become ordinary notes inside the Notes app, and anything you change in Stickies later stays in Stickies.',
        ],
        steps: [
          'In Stickies, choose File › **Export All to Notes**.',
          'Click **Export All**. You get a folder in Notes for each note colour, and your originals stay in Stickies.',
        ],
      },
      {
        heading: 'Check that Notes is syncing',
        steps: [
          'On each Mac, open System Settings, click your name, then click **iCloud**.',
          'On macOS 15 or later, click **See All** next to Saved to iCloud. On macOS 14, click **Show All** under Apps Using iCloud.',
          'Make sure **Notes** is turned on.',
        ],
      },
      {
        heading: 'Don’t move the Stickies folder to iCloud Drive',
        body: [
          'Some guides suggest it, but Apple doesn’t offer it, and Stickies expects its files to belong to one Mac.',
          'With Stickies open on two Macs, each one saves its own copy of the same notes. An edit on one can wipe out an edit on the other.',
        ],
      },
    ],
    table: {
      heading: 'Sticky notes that sync between Macs',
      head: ['', 'Stickies', 'Apple Notes', 'Tic'],
      rows: [
        ['Syncs between Macs', 'No', 'Yes, with iCloud', 'Yes, the lists you choose'],
        ['Needs the same Apple Account on both', 'No sync', 'Yes', 'No: any folder both Macs share'],
        ['A note on the desktop', 'Yes', 'No, inside the Notes app', 'Yes'],
        ['Checkboxes', 'No', 'Yes', 'Yes'],
        ['On iPhone', 'No', 'Yes', 'No'],
      ],
    },
    tic: {
      heading: 'Sticky notes that do sync: Tic',
      body: [
        'Tic is a sticky note with a checkbox on every line. Turn on sync in its settings, choose a folder both Macs can reach, such as iCloud Drive or Dropbox, and pick the lists you want on both.',
        'Each Mac still decides which lists are open and where they sit. Sync is new and marked experimental, and there’s no iPhone app.',
        FREE,
      ],
      note: {
        title: 'This week',
        color: 'yellow',
        tasks: [
          { t: 'Send slides to Sam', done: true },
          { t: 'Book train home' },
          { t: 'Check Friday times', l: 1 },
          { t: 'Mark essays' },
        ],
      },
    },
    faqs: [
      {
        q: 'Do Stickies sync with iCloud?',
        a: 'No. Stickies has no iCloud setting, so signing in to the same Apple Account on both Macs makes no difference.',
      },
      {
        q: 'Can I see my Stickies on my iPhone?',
        a: 'Not directly, because Stickies is Mac only. Notes you export from Stickies into Apple Notes do show up on your iPhone through iCloud.',
      },
      {
        q: 'Does Tic need iCloud?',
        a: 'No. iCloud Drive is the default, but a Dropbox, Google Drive, OneDrive or Syncthing folder works too. That helps when one of your Macs isn’t on your own iCloud.',
      },
      {
        q: 'How do I copy one note to another Mac?',
        a: 'Choose File › Export Text and send the file across, with AirDrop for example. On the other Mac, open Stickies and choose File › Import Text.',
      },
      {
        q: 'What comes along when a Tic list syncs?',
        a: 'Its tasks, subtasks, ticks and pictures, plus its name, colour and icon. Each Mac decides for itself where the note sits and whether it’s open or pinned.',
      },
      {
        q: 'Does Tic sync all my lists?',
        a: 'No. A list stays on its own Mac until you turn on Sync for it. If you turn it off again later, both Macs keep their copy.',
      },
    ],
    compare: ['stickies'],
  },
  {
    slug: 'sync-to-do-list-between-macs',
    short: 'Sync a to-do list',
    group: 'sync',
    blurb: 'Use iCloud, or a shared folder like Dropbox if one of them is a work Mac.',
    title: 'How to sync a to-do list between two Macs | Tic',
    description:
      'Keep the same to-do list on a work Mac and a home Mac: Reminders and Notes through iCloud, what to do when your work Mac isn’t on your iCloud, and a desktop list app that syncs through any shared folder.',
    h1: 'How to sync a to-do list between two Macs',
    answer:
      'If both Macs use the same Apple Account, you’re nearly there. Reminders and Notes both sync through iCloud once they’re turned on.',
    intro:
      'If one is a work Mac that isn’t on your iCloud, you need an app that syncs through a folder both can reach, such as Dropbox. Tic, the free to-do app I make, does that.',
    published: '2026-11-06',
    modified: '2026-12-27',
    sections: [
      {
        heading: 'Same Apple Account? Use Reminders',
        body: [
          'Your lists, due dates and alerts show up on every Mac, iPhone and iPad signed in to your account. Here’s how to check it’s on:',
        ],
        steps: [
          'On each Mac, open System Settings, click your name, then click **iCloud**.',
          'On macOS 15 or later, click **See All** next to Saved to iCloud. On macOS 14, click **Show All** under Apps Using iCloud.',
          'Turn on **Reminders** and click **Done**.',
        ],
      },
      {
        heading: 'Or keep a checklist in Notes',
        body: [
          'Turn on **Notes** in that same iCloud list. Then press [[Shift]] [[Command]] [[L]] in a note, and each line gets a box you can click.',
          'The list lives inside the Notes app, so it’s a good fit when your tasks belong with other notes.',
        ],
      },
      {
        heading: 'Is your work Mac on another account?',
        body: [
          'Then iCloud can’t help. Both apps need the same Apple Account, and a work Mac often has its own, or has iCloud turned off by your employer.',
          'What works is a folder both Macs can reach, through Dropbox, Google Drive or OneDrive, and a list app that syncs through it. Check your employer’s rules before you put work tasks in a personal account.',
        ],
      },
    ],
    table: {
      heading: 'Which one to pick',
      head: ['', 'Reminders', 'Notes checklist', 'Tic'],
      rows: [
        ['Syncs through', 'iCloud', 'iCloud', 'iCloud Drive, or any folder both Macs share'],
        ['Same Apple Account on both Macs', 'Needed', 'Needed', 'Not needed'],
        ['Where the list lives', 'The Reminders app, or a desktop widget', 'Inside the Notes app', 'A sticky note on the desktop'],
        ['Due dates and alerts', 'Yes', 'No', 'No'],
        ['On iPhone', 'Yes', 'Yes', 'No'],
      ],
    },
    tic: {
      heading: 'Sync only the lists you choose: Tic',
      body: [
        'Tic puts each list in a sticky note on your desktop. In Settings › Sync, choose the folder, then switch on the lists you want on both Macs. The others stay where they are.',
        'Each Mac keeps its own choice of which lists are open and where they sit. Sync is new and marked experimental, and there’s no iPhone app.',
        FREE,
      ],
      note: {
        title: 'Home and work',
        color: 'green',
        tasks: [
          { t: 'Renew passport' },
          { t: 'Book dentist', done: true },
          { t: 'Pick up parcel' },
        ],
      },
    },
    faqs: [
      {
        q: 'Do Reminders sync between Macs?',
        a: 'Yes, when both Macs are signed in to the same Apple Account and Reminders is turned on for iCloud on each.',
      },
      {
        q: 'Does Tic need iCloud to sync?',
        a: 'No. iCloud Drive is the default, but a Dropbox, Google Drive, OneDrive or Syncthing folder works too, and there’s no Tic account.',
      },
      {
        q: 'Can I sync only some of my lists?',
        a: 'In Tic, yes. Each list has its own Sync switch, and new lists stay on their Mac until you turn it on.',
      },
      {
        q: 'How fast do changes show up in Tic?',
        a: 'Tic saves a change to the folder within a few seconds and checks for new ones every 30 seconds. The rest is up to iCloud Drive or Dropbox, which is usually quick.',
      },
      {
        q: 'What happens if I delete a synced list?',
        a: 'In Tic, it’s deleted on every Mac it syncs with. To remove it from one Mac only, turn off Sync for that list first.',
      },
      {
        q: 'What if I change the list on both Macs?',
        a: 'Tic merges the two. If you edited the same task on both, the newer edit wins. A deleted task stays deleted.',
      },
    ],
    compare: ['apple-reminders', 'todoist'],
  },
  {
    slug: 'claude-to-do-list-mac',
    short: 'Claude',
    group: 'agents',
    blurb: 'Ask Claude to plan something and watch the tasks appear on your desktop.',
    title: 'How to let Claude manage your to-do list on a Mac | Tic',
    description:
      'Connect Claude Desktop or Claude Code to a to-do list on your Mac desktop with MCP, so Claude can draft lists, add tasks and tick them off while you watch. Setup takes a minute.',
    h1: 'How to let Claude manage your to-do list on a Mac',
    answer:
      'Connect Claude to Tic, the free to-do app I make, and then just ask. Claude can make lists, add tasks and tick them off, and you see each change in a sticky note on your desktop.',
    intro:
      'Setup takes about a minute. You turn on one switch in Tic, then paste one thing into Claude.',
    published: '2026-11-06',
    modified: '2026-12-27',
    sections: [
      {
        heading: 'Turn on AI agents in Tic',
        steps: [
          'Install Tic and open it.',
          'Press [[Command]] [[Comma]] to open Settings and click **AI Agents**.',
          'Turn on **Allow AI agents to use Tic**. It stays off until you do.',
        ],
      },
      {
        heading: 'Connect Claude Desktop',
        steps: [
          'In Tic’s AI Agents tab, choose **Claude Desktop** next to Client and click **Copy**.',
          'In Claude, open Settings, click **Developer**, then **Edit Config**. This opens `claude_desktop_config.json`.',
          'Paste into the file and save it.',
          'Quit Claude completely and open it again.',
        ],
        tip: '**Does the file already have an mcpServers section?** Add only the tic entry inside it.',
      },
      {
        heading: 'Or connect Claude Code',
        body: [
          'This one is a single command. By default, Claude Code keeps it for the folder you run it in. The `--scope user` part makes it work in all your projects.',
        ],
        steps: [
          'Click **Copy** on the command here. If Tic isn’t in your Applications folder, copy the one in Tic’s settings and add `--scope user` after “add”.',
          'Paste it into Terminal and press [[Return]].',
        ],
        tip: '**Already added it for one project?** In that folder, run `claude mcp remove tic` first.',
      },
      {
        heading: 'Now ask for something',
        body: [
          'Say it the way you’d say it to a person:',
          '“Plan a weekend in Rome and put it in a new Tic list, with packing as subtasks.”',
          '“Add the action items from this meeting to my This week list.”',
          '“Tick off what we finished and clear the completed tasks.”',
          'The note comes forward and fills in as Claude works, without taking the keyboard away from the app you’re in.',
        ],
      },
    ],
    tic: {
      heading: 'Why the list lives in Tic',
      body: [
        'A list in a chat scrolls away. One in Tic stays on your desktop, where you can tick it, edit it and reorder it yourself. It’s still there tomorrow.',
        'Tic only accepts connections from your own Mac, and only after you’ve turned agents on.',
        FREE,
      ],
      note: {
        title: 'Rome weekend',
        color: 'green',
        tasks: [
          { t: 'Book flights', done: true },
          { t: 'Find a hotel near the old town' },
          { t: 'Pack' },
          { t: 'Passport', l: 1 },
          { t: 'Chargers', l: 1 },
        ],
      },
    },
    faqs: [
      {
        q: 'Does Tic send my lists to Anthropic?',
        a: 'No, Tic doesn’t send your lists to anyone. When Claude reads or changes a list, that list becomes part of your conversation with Claude, like anything else you share in a chat.',
      },
      {
        q: 'Does it work with Claude on my iPhone?',
        a: 'No. Tic runs on your Mac, so it works with Claude Desktop and Claude Code on that Mac.',
      },
      {
        q: 'How do I stop Claude from using Tic?',
        a: 'Turn off Allow AI agents to use Tic in Settings › AI Agents. Claude can’t use it again until you turn it back on.',
      },
      {
        q: 'Do I have to keep Tic open?',
        a: 'It has to be running, but Claude can start it for you. If Tic is closed when Claude connects, it opens in the background.',
      },
      {
        q: 'Can Claude see all my lists?',
        a: 'Yes, while agents are turned on. That includes lists you’ve marked Private, because Private only affects what shows on your screen.',
      },
      {
        q: 'Can Claude choose a colour or icon for a list?',
        a: 'Yes. Ask for “a green list with a plane icon” and that’s what appears. It can change them on your existing lists too.',
      },
    ],
    compare: ['todoist', 'things-3'],
  },
  {
    slug: 'coding-agent-to-do-list',
    short: 'Coding agents',
    group: 'agents',
    blurb: 'See which step your agent is on without scrolling back through the chat.',
    title: 'Give your coding agent a to-do list on your desktop | Tic',
    description:
      'Let Claude Code, Codex, VS Code, Grok Build (formerly Cursor), Gemini CLI or Zed write its plan as a checklist on your Mac desktop and tick off each step. Setup for each.',
    h1: 'Give your coding agent a to-do list on your desktop',
    answer:
      'Connect your agent to Tic and ask it to keep its plan there. The plan sits on your desktop as a sticky note, and your agent ticks off each step as it finishes.',
    intro:
      'It works with Claude Code, Codex, VS Code, Gemini CLI, Zed, Grok Build (the new name for Cursor) and Devin Desktop (the new name for Windsurf). Tic is free, and I make it.',
    published: '2026-11-06',
    modified: '2026-12-27',
    sections: [
      {
        heading: 'Connect your agent',
        body: [
          'In Tic, open Settings, click **AI Agents** and turn on **Allow AI agents to use Tic**. Then choose your agent next to Client.',
          '**VS Code:** click **Add to VS Code**. It asks if you trust the server the first time it starts.',
          '**Claude Code:** copy the command, add `--scope user` after “add” so it works in every project, and run it in Terminal.',
          '**Codex, Gemini CLI and Zed:** click **Copy**, then **Open Config File**, and paste.',
          '**Grok Build:** choose Cursor, its old name, then copy and paste the same way. It still reads Cursor’s file.',
          '**Devin Desktop:** choose Windsurf, its old name, and click **Copy**. Paste into `~/.config/devin/mcp_config.json`, because the file Tic opens is the old one.',
        ],
        tip: '**Does the file already have other servers in it?** Add only the tic entry beside them.',
      },
      {
        heading: 'Tell it to work from a list',
        body: [
          'Most agents read a file of project instructions, such as AGENTS.md or CLAUDE.md. Add this once and you won’t have to ask every time:',
          '“Before a task with several steps, write the plan as a Tic list named after the task, one step per task and sub-steps nested under it. Tick each step off in Tic as you finish it.”',
        ],
      },
      {
        heading: 'Watch it work',
        body: [
          'The list opens on your desktop without taking the keyboard from your editor. Ticks appear as your agent makes them, and finishing every sub-step ticks the step above.',
          'It’s your list too. Tick, edit or reorder anything, and your agent reads the same list. When the work is done, ask it to clear the completed tasks.',
        ],
      },
    ],
    table: {
      heading: 'What the agent can do in Tic',
      head: ['Tool', 'What it does'],
      rows: [
        ['create_note', 'Makes a new list on the desktop, optionally with tasks and subtasks'],
        ['add_tasks', 'Adds tasks to a list, nested up to three levels'],
        ['update_task', 'Edits a task or ticks it; ticking a parent ticks its subtasks'],
        ['move_task', 'Reorders or re-nests a task, keeping its ticks'],
        ['clear_completed', 'Removes the ticked tasks from a list'],
        ['list_notes, get_note', 'Reads your lists and their tasks'],
        ['focus_note', 'Brings a list to the front when it needs your attention'],
        ['set_task_image', 'Attaches a screenshot or image to a task'],
      ],
    },
    tic: {
      heading: 'A plan you can see: Tic',
      body: [
        'Plans in a chat scroll out of sight. In Tic, the plan sits beside your editor, so one look tells you where things are.',
        'Everything between Tic and your agent stays on your Mac, and agents are off until you turn them on.',
        FREE,
      ],
      note: {
        title: 'Add dark mode',
        color: 'purple',
        tasks: [
          { t: 'Read the theme code', done: true },
          { t: 'Add colour tokens', done: true },
          { t: 'Update the components' },
          { t: 'Buttons', l: 1, done: true },
          { t: 'Menus', l: 1 },
          { t: 'Run the tests' },
        ],
      },
    },
    faqs: [
      {
        q: 'Which coding agents work with Tic?',
        a: 'Claude Code, Codex, VS Code, Gemini CLI, Zed, Grok Build and Devin Desktop. Tic’s settings also have a standard block that most other MCP clients accept.',
      },
      {
        q: 'Do I need an account or an API key?',
        a: 'Not for Tic. It runs on your Mac and there’s nothing to sign up for. Your agent may need its own account.',
      },
      {
        q: 'Can the agent delete my tasks?',
        a: 'Yes, if you ask it to, and that can’t be undone. You can turn agents off at any time in Settings › AI Agents.',
      },
      {
        q: 'What happened to Cursor and Windsurf?',
        a: 'They have new names. Cursor became Grok Build in November 2026, and Windsurf became Devin Desktop in June 2026. Tic’s settings still list them under the old ones.',
      },
      {
        q: 'Can two agents share a list?',
        a: 'Yes. Each agent has its own connection to Tic and they all see the same lists, so one can write the plan and another can work through it.',
      },
      {
        q: 'Can I give an agent its own colour?',
        a: 'Yes. Add it to the same instructions, such as “use a purple list with a robot icon”. Then you can tell at a glance whose plan it is.',
      },
    ],
    compare: ['todoist'],
  },
  {
    slug: 'mcp-to-do-list',
    short: 'What is an MCP list?',
    group: 'agents',
    blurb: 'What MCP means in plain words, and what an assistant can do with your list.',
    title: 'What is an MCP to-do list? | Tic',
    description:
      'MCP lets AI assistants use your apps. An MCP to-do list is one that Claude, Codex or another agent can read and update. What it can do, what stays private, and how to set one up on a Mac.',
    h1: 'What is an MCP to-do list?',
    answer:
      'It’s a to-do list your AI assistant can use. You say “add oat milk to my groceries list” and it’s there, without copying anything out of the chat.',
    intro:
      'MCP is short for Model Context Protocol, an open standard that lets assistants like Claude and Codex use other apps. Tic, the free to-do app I make, is an MCP to-do list for the Mac desktop.',
    published: '2026-11-06',
    modified: '2026-12-27',
    sections: [
      {
        heading: 'How it works',
        body: [
          'The list app offers a set of tools, such as one for adding tasks and one for ticking them. When you ask for something, the assistant picks the right tool and the app makes the change.',
          'With Tic, your lists are sticky notes on your desktop, so you see the new line appear the moment it’s added.',
        ],
      },
      {
        heading: 'What you can ask for',
        body: [
          'An assistant can turn a plan into a list with subtasks. It can add tasks, edit them, tick them off, reorder them and clear the finished ones. It can even attach an image to a task.',
          'It can read your lists too, so “what’s left for today?” gets a real answer.',
        ],
      },
      {
        heading: 'What stays private',
        body: [
          'In Tic, all of this is off until you turn it on. It only listens on your Mac, and Tic doesn’t send your lists to anyone.',
          'The assistant does see the lists it reads or changes. They become part of your conversation, like anything else you share in a chat.',
        ],
      },
      {
        heading: 'Set one up on your Mac',
        steps: [
          'Install Tic, press [[Command]] [[Comma]] to open Settings and click **AI Agents**.',
          'Turn on **Allow AI agents to use Tic**.',
          'Choose your assistant next to Client and follow the setup it shows. VS Code takes one click. The others take one paste.',
          'Restart the assistant if it asks, then ask it to make you a list.',
        ],
      },
    ],
    table: {
      heading: 'A list in the chat, or an MCP to-do list',
      head: ['', 'A list the assistant writes in the chat', 'An MCP to-do list'],
      rows: [
        ['Where it lives', 'In the conversation', 'In your list app, on your desktop'],
        ['Ticked off as work gets done', 'No, you ask for a new version', 'Yes, the assistant ticks it'],
        ['You can edit it too', 'Only by copying it out', 'Yes, it’s the same list'],
        ['Still there next week', 'Somewhere in your chat history', 'In your lists'],
      ],
    },
    tic: {
      heading: 'An MCP to-do list for your desktop: Tic',
      body: [
        'Each list is a sticky note with a checkbox on every line. You can tick, edit and reorder it yourself, and your assistant works on the same list.',
        'It works with Claude Desktop, Claude Code, Codex, VS Code, Gemini CLI, Zed, Grok Build (formerly Cursor) and Devin Desktop (formerly Windsurf).',
        FREE,
      ],
      note: {
        title: 'Today',
        color: 'blue',
        tasks: [
          { t: 'Reply to the design review', done: true },
          { t: 'Draft the launch post' },
          { t: 'Outline', l: 1, done: true },
          { t: 'First draft', l: 1 },
          { t: 'Book the dentist' },
        ],
      },
    },
    faqs: [
      {
        q: 'Which AI apps can use an MCP to-do list?',
        a: 'Any that can start an MCP server on your Mac, such as Claude Desktop, Claude Code, the ChatGPT desktop app, Codex and VS Code. ChatGPT on the web only connects to servers on the internet, so it can’t use Tic.',
      },
      {
        q: 'Is it safe to let an AI edit my list?',
        a: 'It can only use the tools the app offers, and only while you have it turned on. In Tic those include deleting tasks and lists, which can’t be undone, so read what it plans to do first.',
      },
      {
        q: 'Do I need an account or an API key?',
        a: 'Not for Tic. It runs on your Mac with nothing to sign up for. Your AI assistant may need its own account.',
      },
      {
        q: 'Can two assistants use the same list?',
        a: 'Yes. They all work on the lists in your app, so Claude can write a plan and Codex can tick it off.',
      },
      {
        q: 'Does it work without the internet?',
        a: 'The list does, because Tic keeps it on your Mac. Most assistants need a connection to answer you.',
      },
      {
        q: 'Do I have to use the assistant?',
        a: 'No. It’s a normal to-do list, and you can add, edit and tick things by hand whenever you like.',
      },
    ],
    compare: ['todoist', 'things-3', 'apple-reminders'],
  },
  {
    slug: 'chatgpt-codex-to-do-list',
    short: 'ChatGPT and Codex',
    group: 'agents',
    blurb: 'One setup covers the ChatGPT desktop app, the Codex CLI and its editor extension.',
    title: 'How to connect ChatGPT and Codex to your to-do list on a Mac | Tic',
    description:
      'Let OpenAI’s Codex and the ChatGPT desktop app create lists, add tasks and tick them off in sticky notes on your Mac desktop, over MCP. One setup covers the Codex CLI, the Codex IDE extension and the ChatGPT desktop app.',
    h1: 'How to connect ChatGPT and Codex to a to-do list on your Mac',
    answer:
      'Add Tic, the free to-do app I make, to Codex’s config file. The ChatGPT desktop app, the Codex CLI and the Codex editor extension all read that file, so you only do it once.',
    intro:
      'After that they can make lists, add tasks and tick them off in sticky notes on your desktop. ChatGPT in a browser can’t, because it only connects to servers on the internet.',
    published: '2026-11-06',
    modified: '2026-12-27',
    sections: [
      {
        heading: 'Turn on AI agents in Tic',
        steps: [
          'Install Tic and open it.',
          'Press [[Command]] [[Comma]] to open Settings and click **AI Agents**.',
          'Turn on **Allow AI agents to use Tic**. It stays off until you do.',
        ],
      },
      {
        heading: 'Add Tic to Codex',
        body: ['The block here is ready to copy. If Tic isn’t in your Applications folder, use the one in its settings, which has the right path.'],
        steps: [
          'Click **Copy** on the block, or in Tic’s AI Agents tab choose **Codex CLI** next to Client and click **Copy**.',
          'Open `~/.codex/config.toml` in a text editor. Create the file if it isn’t there.',
          'Paste the block and save. If the ChatGPT app is open, quit it and open it again.',
        ],
        tip: '**Rather use Terminal?** Run this once: `codex mcp add tic -- "/Applications/Tic.app/Contents/MacOS/Tic" --mcp`',
      },
      {
        heading: 'Where it works, and where it doesn’t',
        body: [
          'The ChatGPT desktop app and the Codex extension for VS Code and similar editors read the same file, so there’s nothing more to set up.',
          'ChatGPT in a browser doesn’t read files on your Mac, so it can’t reach Tic.',
        ],
      },
      {
        heading: 'Now ask for something',
        body: [
          'Say it in plain words:',
          '“Make a Tic list for this release, with the checks as subtasks.”',
          '“Add these three bugs to my This week list.”',
          'For coding work, add a line to the AGENTS.md file in your project: “Keep your plan for multi-step tasks in a Tic list and tick each step off as you finish it.” Codex reads that file and keeps the list up to date as it works.',
        ],
      },
    ],
    table: {
      heading: 'Which OpenAI apps can use Tic',
      head: ['', 'Uses Tic', 'How'],
      rows: [
        ['Codex CLI', 'Yes', 'The [mcp_servers.tic] block in ~/.codex/config.toml, or codex mcp add'],
        ['Codex IDE extension', 'Yes', 'The same config.toml'],
        ['ChatGPT desktop app', 'Yes', 'The same config.toml'],
        ['ChatGPT on the web', 'No', 'It only connects to MCP servers on the internet'],
      ],
    },
    tic: {
      heading: 'A list Codex can tick: Tic',
      body: [
        'Each list is a sticky note on your desktop. When Codex changes it you see it right away, and you can tick, edit or reorder it yourself.',
        'Tic only accepts connections from your own Mac, and only after you’ve turned agents on.',
        FREE,
      ],
      note: {
        title: 'Release 2.4',
        color: 'pink',
        tasks: [
          { t: 'Bump the version', done: true },
          { t: 'Run the checks' },
          { t: 'Unit tests', l: 1, done: true },
          { t: 'UI tests', l: 1 },
          { t: 'Write the release notes' },
        ],
      },
    },
    faqs: [
      {
        q: 'Can ChatGPT add tasks to my to-do list?',
        a: 'The ChatGPT desktop app on a Mac can, once Tic is in Codex’s config file. ChatGPT on the web can’t, because it only connects to servers on the internet.',
      },
      {
        q: 'Where is Codex’s config file?',
        a: 'At `~/.codex/config.toml` in your home folder. Tic’s Settings › AI Agents gives you the block to paste into it.',
      },
      {
        q: 'Do I need an OpenAI API key for Tic?',
        a: 'Not for Tic. There’s nothing to sign up for. Codex and ChatGPT need their own sign-in, as usual.',
      },
      {
        q: 'Can I set it up without editing a file?',
        a: 'Yes. In the ChatGPT desktop app, open Settings, select MCP servers, then Add server. Name it tic, choose STDIO, enter the command from Tic’s settings and save. Then select Restart.',
      },
      {
        q: 'How do I check that it’s connected?',
        a: 'Type `/mcp` in the ChatGPT desktop app, or run `codex mcp list` in Terminal. You should see tic in the list.',
      },
      {
        q: 'Can I turn it on for one project only?',
        a: 'Yes. Put the block in a `.codex/config.toml` file inside the project. Codex reads it once you’ve marked the project as trusted.',
      },
    ],
    compare: ['todoist'],
  },
  {
    slug: 'sticky-note-over-full-screen-app',
    short: 'Over full-screen apps',
    group: 'notes',
    blurb: 'Stickies vanish when an app goes full screen. Here’s what to do instead.',
    title: 'How to keep a sticky note on top of a full-screen app on Mac | Tic',
    description:
      'Stickies’ Float on Top can’t reach an app in full screen, which runs in its own space. Two workarounds, and a free sticky note that stays over full-screen apps.',
    h1: 'How to keep a sticky note on top of a full-screen app on Mac',
    answer:
      'Stickies can’t do it. Float on Top keeps a note in front of other windows, but an app in full screen moves to a space of its own and the note stays behind.',
    intro:
      'You can make the app fill the screen without going full screen, and your note stays in view. Or use Tic, the free sticky-note app I make: a pinned list can stay on top of full-screen apps.',
    published: '2026-11-24',
    modified: '2026-12-27',
    sections: [
      {
        heading: 'Where your note went',
        body: [
          'When you click an app’s green button, macOS gives it its own space, much like a second desktop. Your note is still on the desktop you left.',
          'To get back to it, swipe left or right with three or four fingers on the trackpad, or press [[Control]] and the Left or Right Arrow key.',
        ],
      },
      {
        heading: 'Fill the screen without going full screen',
        body: [
          'The window covers the screen but stays on your desktop, with the menu bar and Dock still showing. A floating note stays in front of it.',
        ],
        steps: [
          'If the app is in full screen, point at its green button and choose **Exit Full Screen**.',
          'On macOS 15 or later, point at the green button and click **Fill**, or press [[Fn]] [[Control]] [[F]]. On macOS 14, hold [[Option]] and click the green button.',
          'Click your note and choose Window › **Float on Top**, or press [[Option]] [[Command]] [[F]].',
        ],
        tip: '**Is the note covering something?** Choose Window › Translucent to see through it.',
      },
      {
        heading: 'Or put your list beside the app',
        body: [
          'Split View shows two windows side by side in full screen. Your app gets less room, but the list is always there.',
        ],
        steps: [
          'Point at the app’s green button. On macOS 15 or later, choose Full Screen › **Left of Screen**. On macOS 14, choose **Tile Window to Left of Screen**.',
          'On the other side, click the window with your list.',
          'Drag the bar in the middle to give your app more room.',
        ],
      },
      {
        heading: 'Keep a Tic list over full screen',
        body: [
          'In Tic, a pinned list can stay on top of any app in full screen. Flip the switch under the picture to see the difference.',
        ],
        steps: [
          'Point at the top of the list and click the pin.',
          'Click **⋯** and turn on **Over full-screen apps**. You only see this switch while the list is pinned.',
          'Put any app in full screen. The list stays on top.',
        ],
      },
    ],
    table: {
      heading: 'Stickies and Tic over other apps',
      head: ['', 'Stickies', 'Tic'],
      rows: [
        ['Keep a note in front of other windows', 'Window › Float on Top', 'Pin the list'],
        ['In front of a maximised window', 'Yes', 'Yes'],
        ['In front of an app in full screen', 'No', 'Yes, with Over full-screen apps'],
        ['Checkboxes', 'No', 'Yes'],
        ['Price', 'Free, built in', 'Free and open source'],
      ],
    },
    tic: {
      heading: 'A note that stays put: Tic',
      body: [
        'Tic keeps the idea of Stickies and puts a checkbox on every line. Pin a list and it stays in view, whether you’re in your slides or your code editor.',
        'Lists folded into the edge of the screen can come along too. Turn on Show tabs over full-screen apps in Settings › General.',
        FREE,
      ],
      note: {
        title: 'Release day',
        icon: '🚀',
        color: 'purple',
        tasks: [
          { t: 'Merge the release branch', done: true },
          { t: 'Tag <code>v2.4.0</code>', done: true },
          { t: 'Watch the deploy' },
          { t: 'Error rates', l: 1 },
          { t: 'Sign-ups', l: 1 },
          { t: 'Post the changelog' },
        ],
      },
    },
    faqs: [
      {
        q: 'Why does my sticky note disappear when I go full screen?',
        a: 'Full screen moves the app into its own space, separate from your desktop. The note is still on the desktop, so swipe back and you’ll see it.',
      },
      {
        q: 'Does Float on Top work over full-screen apps?',
        a: 'No. It keeps a note in front of other windows on the same desktop, and an app in full screen isn’t on that desktop.',
      },
      {
        q: 'Does a Tic list show on my other desktops too?',
        a: 'Yes, once Over full-screen apps is on. Unpin the list and it goes back to its own desktop.',
      },
      {
        q: 'What’s the shortcut for full screen?',
        a: 'Press [[Control]] [[Command]] [[F]], or [[Fn]] [[F]]. The same keys take you back out.',
      },
      {
        q: 'I have two displays. Can I keep notes on one?',
        a: 'Yes. Put the app in full screen on one display and leave your notes on the other. This needs Displays have separate Spaces, which you’ll find in System Settings › Desktop & Dock.',
      },
      {
        q: 'Do I have to pin the list every time?',
        a: 'No. Tic remembers both the pin and the switch, so the list is still there after a restart.',
      },
    ],
    compare: ['stickies'],
  },
  {
    slug: 'sticky-notes-screen-edge-mac',
    short: 'At the screen edge',
    group: 'notes',
    blurb: 'Tuck notes against the side of the screen and open them when you need them.',
    title: 'How to keep sticky notes at the side of your Mac screen | Tic',
    description:
      'Stickies can’t tuck a note into the edge of your Mac screen. How to collapse and float a note instead, what Stage Manager does, and lists that dock to the side.',
    h1: 'How to keep sticky notes at the side of your Mac screen',
    answer:
      'Stickies can’t tuck a note into the edge of the screen. The closest you can get is to shrink a note to a thin bar, drag it to the side and keep it floating there.',
    intro:
      'For a list that folds into the edge and slides out when you click it, there’s Tic, the free sticky-note app I make. You can try that further down this page.',
    published: '2026-11-24',
    modified: '2026-12-27',
    sections: [
      {
        heading: 'Shrink a note and park it at the side',
        steps: [
          'Double-click the note’s title bar, or press [[Command]] [[M]]. It collapses to a bar that shows the first line.',
          'Drag the bar to the side of the screen.',
          'Choose Window › **Float on Top** so other windows don’t cover it.',
          'Double-click the bar to open the note, and again to close it.',
        ],
        tip: '**Got several notes?** Press [[Option]] [[Command]] [[M]] to collapse them all. Window › Arrange By then groups them by colour, content or date.',
      },
      {
        heading: 'What you give up',
        body: [
          'It’s still a bar on your screen, so it covers whatever is under it. It doesn’t put itself away either. Open a note and it stays open until you double-click it again.',
          'There’s also nothing to tick, because a Stickies note is only text.',
        ],
        link: { href: '/guides/stickies-checkboxes/', label: 'How to add checkboxes in Stickies' },
      },
      {
        heading: 'What about Stage Manager?',
        body: [
          'It keeps apps at the side, not notes. Your recent apps line up on the left, and the window you’re working in sits in the middle.',
          'To try it, open System Settings, click **Desktop & Dock** and turn on **Stage Manager**.',
        ],
        tip: '**Don’t see your other apps?** Move the pointer to the left edge of the screen. To keep them in view, turn on “Show recent apps in Stage Manager” in the same settings.',
      },
    ],
    table: {
      heading: 'Stickies or Tic at the side of the screen',
      head: ['', 'Stickies, collapsed', 'Tic, docked'],
      rows: [
        ['What stays at the side', 'The note’s title bar, wherever you drag it', 'A thin sliver in the list’s colour, in the left or right edge'],
        ['In front of other windows', 'With Window › Float on Top, set per note', 'Yes, on top of every window'],
        ['What you see at a glance', 'The note’s first line', 'Point at it: the list’s name, icon and open tasks'],
        ['Open it', 'Double-click the title bar', 'Click the tab'],
        ['Put it away', 'Double-click the title bar again', 'It goes back by itself when you move on, or press Esc'],
        ['Checkboxes', 'No', 'Yes'],
      ],
    },
    tic: {
      heading: 'Fold a list into the edge: Tic',
      body: [
        'Drag a list to the left or right edge of the screen and it folds into a tab. This one works: point at the yellow strip on the right, then click it.',
        'At rest it’s a thin strip on top of every window, so nothing hides it. It slides out when you click and goes back a second after your pointer leaves. To take a list off the edge, drag it away.',
        FREE,
      ],
      note: {
        title: 'Follow-ups',
        icon: '📌',
        color: 'pink',
        tasks: [
          { t: 'Send Sam the <strong>contract</strong>', done: true },
          { t: 'Call the bank back' },
          { t: 'Book the team lunch' },
          { t: 'Check dietary needs', l: 1 },
        ],
      },
    },
    faqs: [
      {
        q: 'How do I collapse a sticky note on a Mac?',
        a: 'In Stickies, double-click the note’s title bar. It shrinks to a bar that shows the first line. Double-click again to open it.',
      },
      {
        q: 'Can I dock a list between two displays?',
        a: 'In Tic, yes. Drag the list to the edge where the two displays meet and let go there.',
      },
      {
        q: 'Can a docked list show over full-screen apps?',
        a: 'Yes. In Tic’s Settings › General, turn on Show tabs over full-screen apps. It’s off until you do.',
      },
      {
        q: 'How do I take a Tic list off the edge?',
        a: 'Drag it away, or Control-click its tab and choose Undock. When the list is open, the lit dock button at its top does the same.',
      },
      {
        q: 'Can I dock more than one list?',
        a: 'Yes. Each list gets its own tab, and tabs on the same edge move apart so they never cover each other.',
      },
      {
        q: 'Can I change what a docked tab shows?',
        a: 'Yes. In Tic’s Settings › General, under Docked tabs, choose Title, or Title + count to see how many tasks are left as well.',
      },
    ],
    compare: ['stickies'],
  },
  {
    slug: 'emoji-in-sticky-notes-mac',
    short: 'Emoji in notes',
    group: 'notes',
    blurb: 'Open the emoji picker from the keyboard, and use one to tell your notes apart.',
    title: 'How to add emoji to sticky notes on Mac | Tic',
    description:
      'Add emoji to a Stickies note with Control-Command-Space or Globe-E, use one as the note’s label, and give each to-do list in Tic its own emoji or symbol icon.',
    h1: 'How to add emoji to sticky notes on Mac',
    answer:
      'Click in the note and press [[Control]] [[Command]] [[Space]]. Search for the emoji you want, click it, and it lands in your note.',
    intro:
      'Below you’ll find a quicker way for common ones, and how to use an emoji to tell your notes apart.',
    published: '2026-11-24',
    modified: '2026-12-27',
    sections: [
      {
        heading: 'Add an emoji to a Stickies note',
        steps: [
          'Click in the note where the emoji should go.',
          'Press [[Control]] [[Command]] [[Space]]. You can also press [[Fn]] [[E]] or [[Globe]] [[E]], or choose Edit › **Emoji & Symbols**.',
          'Type a word like “heart” or “star” to search.',
          'Click the emoji. If the viewer is open as a full window, double-click it.',
        ],
      },
      {
        heading: 'Quicker: type the word first',
        body: [
          'Type a word like heart, then press [[Fn]] [[E]] or [[Globe]] [[E]]. Your Mac suggests emoji that match. Press [[Return]] to swap the word for the emoji, or pick another one.',
        ],
        tip: '**Want a single key for it?** Open System Settings, click Keyboard, and set “Press fn key to” or “Press Globe key to” to Show Emoji & Symbols.',
      },
      {
        heading: 'Use an emoji to tell notes apart',
        body: [
          'Stickies notes have no titles or icons. But when you double-click a note’s title bar to collapse it, the bar shows the first line. Start that line with an emoji, like 🛒 Groceries, and you can spot the right one at a glance.',
          'It’s ordinary text, so take care not to delete it when you edit that line.',
        ],
      },
    ],
    table: {
      heading: 'Emoji in Stickies and in Tic',
      head: ['', 'Stickies', 'Tic'],
      rows: [
        ['Emoji in the text', 'Yes, from the Character Viewer', 'Yes, in any task'],
        ['An icon for each note', 'No. Start the first line with an emoji', 'Yes, an emoji or one of 12 symbols'],
        ['Where the label shows', 'In the text, and in the title bar when the note is collapsed', 'Before the title, on the rolled-up bar and on the docked tab'],
        ['Checkboxes', 'No', 'One on every task'],
        ['Price', 'Free, built in', 'Free and open source'],
      ],
    },
    tic: {
      heading: 'Give every list its own icon: Tic',
      body: [
        'In Tic, the sticky-note app I make, a list can have a proper icon. Open its ⋯ menu, choose Icon, and pick an emoji or one of 12 symbols. This picker works, so try a few.',
        'The icon sits before the title, stays there when you roll the list up, and shows on the tab when you fold the list into the edge of the screen. Emoji you’ve used lately come first, and All emoji… opens the full set.',
        FREE,
      ],
      note: {
        title: 'Groceries',
        icon: '🛒',
        color: 'green',
        tasks: [
          { t: 'Oat milk', done: true },
          { t: 'Bread' },
          { t: 'Birthday party 🎂' },
          { t: 'Candles', l: 1, done: true },
          { t: 'Balloons', l: 1 },
        ],
      },
    },
    faqs: [
      {
        q: 'How do I type emoji in other apps?',
        a: 'The same way. Press [[Control]] [[Command]] [[Space]], search, and click the one you want.',
      },
      {
        q: 'Can a Stickies note have a title or an icon?',
        a: 'No. A Stickies note is only its text. When you collapse one, the bar shows its first line, so an emoji at the start of that line works as a label.',
      },
      {
        q: 'Can I use emoji inside tasks in Tic?',
        a: 'Yes. A task is text, so you add emoji the same way as anywhere else on your Mac.',
      },
      {
        q: 'Do Tic’s icons show up on my other Mac?',
        a: 'Yes, if you’ve turned on Sync for that list. The icon travels with the list’s name and colour.',
      },
      {
        q: 'Can an AI assistant choose the icon?',
        a: 'Yes, once you’ve let it use Tic. Ask for something like “make a packing list with a suitcase icon”.',
      },
      {
        q: 'How do I change or remove an icon?',
        a: 'Open the list’s ⋯ menu and choose Icon again. Pick another one, or click Remove to go back to just the title.',
      },
    ],
    compare: ['stickies'],
  },
  {
    slug: 'hide-notes-when-screen-sharing-mac',
    short: 'Hide when sharing',
    group: 'notes',
    blurb: 'Keep your notes out of sight on Zoom, Teams and Google Meet.',
    title: 'How to hide sticky notes when screen sharing on a Mac | Tic',
    description:
      'Keep sticky notes out of a Zoom, Teams or Google Meet screen share on Mac: share one window, hide Stickies with Command-H, or cover private lists in Tic.',
    h1: 'How to hide sticky notes when screen sharing on a Mac',
    answer:
      'Share one window and not your whole screen. Zoom, Teams and Google Meet all let you pick a single window, so nobody sees your desktop or the notes on it.',
    intro:
      'Need to share everything? Click a Stickies note and press [[Command]] [[H]] before you start. All your notes hide at once.',
    published: '2026-11-24',
    modified: '2026-12-27',
    sections: [
      {
        heading: 'Share a single window',
        body: [
          '**Zoom:** click Share, choose the window on the Screens tab, then click Share again. Hold [[Shift]] to pick more than one app.',
          '**Microsoft Teams:** select Share in the meeting controls, then choose a window.',
          '**Google Meet:** click Present now, choose A window or A tab, then click Share.',
        ],
        tip: '**Sharing for the first time?** Your Mac asks if the app can record your screen. If you missed that, look in System Settings › Privacy & Security.',
      },
      {
        heading: 'Or use your Mac’s own share menu',
        body: [
          'On macOS 15 or later, depending on your Mac, there’s a share menu built in. It works in FaceTime and in other video apps that support it. In Microsoft Teams, turn it on first: open Settings › General, find Screen sharing and choose **Use macOS content sharing**.',
        ],
        steps: [
          'Start your call.',
          'Click the **Video** status menu in the menu bar, then the **Screen Share** icon.',
          'Point at the window you want to show and click **Share This Window**.',
        ],
      },
      {
        heading: 'Sharing the whole screen? Hide your notes first',
        steps: [
          'Click any Stickies note.',
          'Press [[Command]] [[H]]. All your notes hide, and nothing is deleted.',
          'After the call, switch back to Stickies to see them again.',
        ],
        tip: '**Want to hide everything else too?** Click the app you’re about to show and press [[Option]] [[Command]] [[H]].',
      },
      {
        heading: 'Turn off notifications too',
        body: [
          'A message can pop up in the middle of a share. Open System Settings, click **Notifications**, and turn off notifications when mirroring or sharing the display.',
        ],
      },
    ],
    tic: {
      heading: 'Cover only your private lists: Tic',
      body: [
        'Hiding every note means you can’t see them either. In Tic, the sticky-note app I make, you mark the lists nobody else should see as Private in their ⋯ menu.',
        'Before you share, choose Cover Private Lists from Tic’s menu bar icon. Those lists show a plain cover, and the rest stay as they are. Click it in the picture to see. Tic can’t tell when a share starts, so you switch the cover on yourself.',
        FREE,
      ],
      note: {
        title: 'Before the call',
        icon: '🎥',
        color: 'blue',
        tasks: [
          { t: 'Close personal tabs', done: true },
          { t: 'Turn on Cover Private Lists', done: true },
          { t: 'Share the demo' },
          { t: 'One window, not the screen', l: 1, done: true },
          { t: 'Notifications off', l: 1 },
        ],
      },
    },
    faqs: [
      {
        q: 'Can people see my sticky notes when I share my screen?',
        a: 'Yes, if you share the whole screen and the notes are on it. Share one window, or hide Stickies with [[Command]] [[H]] first.',
      },
      {
        q: 'Does Command-H close my notes?',
        a: 'No. It hides Stickies without quitting it, and your notes stay as they were.',
      },
      {
        q: 'Does Tic hide private lists from a share by itself?',
        a: 'Not reliably. Private lists are marked to stay out of screen captures, but reports say macOS 15.4 and later can ignore that. Use Cover Private Lists before you share.',
      },
      {
        q: 'Can I make every list private?',
        a: 'Yes. In Tic’s Settings › General, turn on Treat every list as private. Cover Private Lists then covers all of them.',
      },
      {
        q: 'Does the cover work for screenshots and recordings?',
        a: 'Yes. It’s drawn on the note itself, so anything that captures your screen gets the cover. You see it too, until you turn it off.',
      },
      {
        q: 'Can an AI assistant read my private lists?',
        a: 'If you’ve let one use Tic, yes. Private is about what shows on your screen. To keep assistants out, turn them off in Settings › AI Agents.',
      },
    ],
    compare: ['stickies'],
  },
];

export const guidePath = (g: Guide) => `/guides/${g.slug}/`;
