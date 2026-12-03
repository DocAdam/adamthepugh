import React, {useEffect, useRef, useState} from 'react';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import {aquariumComparison, ImprovementPreview} from '@site/src/components/ZooImprovementPreview';
import generated from '@site/src/data/zoo-proposal.generated.json';
import styles from './styles.module.css';

const docsBase = 'https://zoo.dev/docs';
const aquariumUrl = `${docsBase}/zoo-design-studio/features/data-management/aquarium`;
const aquariumProcedureUrl = `${aquariumUrl}#publish-a-project`;
const librariesUrl = `${docsBase}/zoo-design-studio/features/data-management/project-libraries`;
const syncUrl = `${docsBase}/zoo-design-studio/features/data-management/cloud-sync`;
const browserUrl = `${docsBase}/zoo-design-studio/features/workspace/project-browser`;
const statusLabels = {
  established: 'Existing Requirement',
  recommended: 'Recommended Standard',
  proposal: 'Proposed Improvement',
  generated: 'Generated Reference',
  mixed: 'Requires Product Verification',
};

const guideGroups = [
  {
    label: 'Start Here',
    topics: [
      {id: 'ownership', label: 'Documentation Source Ownership', status: 'established'},
      {id: 'validation', label: 'Validation Commands', status: 'established'},
    ],
  },
  {
    label: 'Use Zoo Terminology',
    topics: [
      {id: 'design-glossary', label: 'Zoo Design Studio Glossary', status: 'generated'},
      {id: 'kcl-glossary', label: 'KCL Glossary', status: 'generated'},
    ],
  },
  {
    label: 'Create a Page',
    topics: [
      {id: 'feature-template', label: 'Feature Overview Template', status: 'recommended'},
      {id: 'how-to-template', label: 'How-to Guide Template', status: 'recommended'},
      {id: 'headings', label: 'Titles and Headings', status: 'recommended'},
      {id: 'labels', label: 'Interface Labels and Commands', status: 'recommended'},
      {id: 'writing', label: 'Technical Explanations', status: 'recommended'},
      {id: 'metadata', label: 'Metadata Reference', status: 'generated'},
    ],
  },
  {
    label: 'Use Markdown and MDX',
    topics: [
      {id: 'components', label: 'Documentation Components', status: 'generated'},
      {id: 'images', label: 'Images and Screenshots', status: 'recommended'},
      {id: 'links', label: 'Links and Related Topics', status: 'recommended'},
    ],
  },
  {
    label: 'Review a Change',
    topics: [
      {id: 'claims', label: 'Product Claims and Destructive Actions', status: 'mixed'},
      {id: 'accessibility', label: 'Accessibility Review', status: 'recommended'},
      {id: 'decisions', label: 'Adopt and Maintain the Guide', status: 'proposal'},
    ],
  },
];

const guideTopicMap = Object.fromEntries(
  guideGroups.flatMap((group) => group.topics.map((topic) => [topic.id, topic])),
);

const readerPaths = [
  {
    id: 'projects',
    label: 'Working With Projects',
    intro: "Follow a project from the place you open it to the place you'd submit it for public review.",
    topics: [
      {
        name: 'Project Browser',
        purpose: 'Find projects, act on them, and inspect cloud and publication states.',
        url: `${docsBase}/zoo-design-studio/features/workspace/project-browser`,
      },
      {
        name: 'Project Libraries',
        purpose: 'Choose whether a project is in a local directory or Personal Cloud.',
        url: `${docsBase}/zoo-design-studio/features/data-management/project-libraries`,
      },
      {
        name: 'Cloud Sync',
        purpose: 'Use projects across devices and resolve synchronization states.',
        url: `${docsBase}/zoo-design-studio/features/data-management/cloud-sync`,
      },
      {
        name: 'Aquarium',
        purpose: 'Submit a cloud project for review and understand publication status.',
        url: `${docsBase}/zoo-design-studio/features/data-management/aquarium`,
      },
    ],
  },
  {
    id: 'zookeeper',
    label: 'Working With Zookeeper',
    intro: 'Start with what Zookeeper can do. Go to Project Instructions for preferences that stay with a project, or to the KCL docs for details about functions and sketch constraints.',
    topics: [
      {
        name: 'Zookeeper',
        purpose: 'Understand agent capabilities, context, model queries, and modes.',
        url: `${docsBase}/zoo-design-studio/zookeeper`,
      },
      {
        name: 'Project Instructions',
        purpose: 'Store persistent project preferences in AGENTS.md.',
        url: `${docsBase}/zoo-design-studio/features/ml-ai/project-instructions`,
      },
      {
        name: 'KCL Functions',
        purpose: 'Use language guidance for reusable model logic.',
        url: `${docsBase}/kcl-lang/functions`,
      },
      {
        name: 'Solver reference',
        purpose: 'Open the generated reference for sketch constraints and solver functions.',
        url: `${docsBase}/kcl-std/modules/std-solver`,
      },
    ],
  },
  {
    id: 'engine',
    label: 'Building With the Engine API',
    intro: 'Start with what the Engine API does. Try a request in the TypeScript quickstart, then use the reference when you need an endpoint, authentication details, or an error code.',
    topics: [
      {
        name: 'Engine API',
        purpose: 'Understand remote CAD execution and the relationship between the web API and SDKs.',
        url: `${docsBase}/developer-tools/engine-api`,
      },
      {
        name: 'TypeScript Quickstart',
        purpose: 'Make a first API request with a guided example.',
        url: `${docsBase}/developer-tools/tutorials/beginner-onboarding-js`,
      },
      {
        name: 'API Reference',
        purpose: 'Find generated endpoints and schemas.',
        url: `${docsBase}/developer-tools/api`,
      },
      {
        name: 'Authentication',
        purpose: 'Configure access before a request.',
        url: `${docsBase}/developer-tools/api/authentication`,
      },
      {
        name: 'Errors',
        purpose: 'Interpret service errors during implementation.',
        url: `${docsBase}/developer-tools/api/errors`,
      },
    ],
  },
];

const topicOutlines = [
  {
    id: 'cloud-sync',
    label: 'Cloud Sync',
    url: `${docsBase}/zoo-design-studio/features/data-management/cloud-sync`,
    current: [
      'Getting Started',
      'Common Workflows: devices, conflicts, stop syncing, publish',
      'Common Questions: storage, privacy, files, offline work, warnings',
      'Related',
    ],
    proposed: [
      'How Cloud Sync Works',
      'Start with Personal Cloud',
      'Cross-device, conflict, and local-only tasks',
      'Storage, Privacy, and Offline Work',
      'Troubleshoot Project Identity',
      'Turn Off the Cloud Sync Plug-in',
      'Related',
    ],
    actions: [
      ['Retain', 'Cross-device, conflict, storage, privacy, and warning information.'],
      ['Relocate', 'Group access and risk questions by reader need.'],
      ['Consolidate', 'Keep the publication procedure in Aquarium and link to it.'],
      ['Rewrite', 'Define Cloud Sync directly and separate project storage from plug-in settings.'],
    ],
  },
  {
    id: 'project-libraries',
    label: 'Project Libraries',
    url: `${docsBase}/zoo-design-studio/features/data-management/project-libraries`,
    current: [
      'Managing libraries',
      'Create a Project in a Library',
      'Move Projects Between Libraries',
      'Delete a Project',
      'Desktop and Browser Differences',
    ],
    proposed: [
      'Choose a Library Type',
      'Directory Libraries and Cloud Libraries',
      'Manage Libraries',
      'Create, Move, and Delete a Project',
      'Desktop and Browser Differences',
      'Related',
    ],
    actions: [
      ['Retain', 'Library types, tasks, platform differences, and data effects.'],
      ['Rewrite', 'Use Home and Project Browser as the engineering glossary defines them.'],
      ['Rewrite', 'Send the Cloud Sync link to the Cloud Sync page.'],
      ['Remove', 'Remove release timing unless an owned roadmap supplies it.'],
    ],
  },
  {
    id: 'project-browser',
    label: 'Project Browser',
    url: `${docsBase}/zoo-design-studio/features/workspace/project-browser`,
    current: [
      'What You Can Do',
      'Aquarium Publication Status',
      'Duplicate a Project',
      'What You Cannot Do',
      'Key Differences in This Area',
    ],
    proposed: [
      'What You Can Do',
      'Project and Publication Status',
      'Duplicate a Project',
      'Access Limits',
      'Related',
    ],
    actions: [
      ['Retain', 'The direct definition, capability list, task, and naming result.'],
      ['Relocate', 'Group storage and publication status without repeating details.'],
      ['Consolidate', 'Use Access Limits for the current write-access constraint.'],
      ['Reuse', 'Use this flexible pattern in the Feature Overview template.'],
    ],
  },
  {
    id: 'aquarium',
    label: 'Aquarium',
    url: `${docsBase}/zoo-design-studio/features/data-management/aquarium`,
    current: [
      'Public Model Page',
      'Publish a project',
      'Resubmitting a project',
      'Submitted Version and Status',
      'Remove a project from the Aquarium',
      'Terms',
    ],
    proposed: [
      'How Aquarium Relates to Your Project',
      'Public Model Pages',
      'Publish a Project: prerequisites, then steps',
      'Check Publication Status',
      'Update a Submission',
      'Remove a Project from Aquarium',
      'Terms',
    ],
    actions: [
      ['Retain', 'The purpose, steps, status table, removal effects, and terms link.'],
      ['Relocate', 'Put sign-in, username, KCL, and error prerequisites before the steps.'],
      ['Reorganize', 'Put captured version, status, and update actions in reader sequence.'],
      ['Rewrite', 'Link the Cloud Sync requirement to the named service.'],
    ],
  },
  {
    id: 'zookeeper',
    label: 'Zookeeper',
    url: `${docsBase}/zoo-design-studio/zookeeper`,
    current: [
      'The Agent at a Glance',
      'Conversation as a Design Interface',
      'Turning Intent into Geometry',
      'Model-Aware Tools and Selection Awareness',
      'Internet-Aware Reasoning and Agent Modes',
      "What's Coming Next",
      'CAD as Collaboration and Closing Thoughts',
    ],
    proposed: [
      'What Zookeeper Can Do',
      'Use Conversation and Model Context',
      'Create and Edit Geometry',
      'Query Model Properties',
      'Use Selection Context and External References',
      'Choose an Agent Mode',
      'Current Limits and Availability',
      'Related',
    ],
    actions: [
      ['Retain', 'Concrete capabilities, project instructions, KCL choices, and modes.'],
      ['Reference', 'Keep detailed Project Instructions and KCL content in their sources.'],
      ['Rewrite', 'Give each informative screenshot a purpose-specific description.'],
      ['Remove', 'Move future timing and unsupported comparisons to an owned source.'],
    ],
  },
  {
    id: 'engine-api',
    label: 'Engine API',
    url: `${docsBase}/developer-tools/engine-api`,
    current: [
      'What is it?',
      'Intuitive, first-class Web API',
      'Powerful Remote Compute',
      'Always The Latest',
      'What will you build?',
    ],
    proposed: [
      'What the Engine API Does',
      'Web API and SDKs',
      'Remote CAD Execution',
      'Updates and Compatibility',
      'Start Building: TypeScript Quickstart and API Reference',
    ],
    actions: [
      ['Retain', 'The web protocol, generated SDK, remote execution, and next-step subjects.'],
      ['Rewrite', 'Start with the developer decision and explain the service in sequence.'],
      ['Remove', 'Remove competitor comparisons and unsupported performance promises.'],
      ['Verify', 'Ask maintainers to confirm exact SDK and update-policy wording.'],
    ],
  },
];

const improvements = [
  {
    id: 'reuse',
    label: 'Cloud Sync and Aquarium',
    title: 'Keep the publication procedure in one place',
    source: `${docsBase}/zoo-design-studio/features/data-management/cloud-sync`,
    current: `### Publish To Our Project Showcase\n\n1. Open the project and click the Publish button.\n2. Complete the Aquarium submission.\n3. Wait for Published.\n4. Share the public URL.`,
    proposed: `### Publish a Project to Aquarium\n\nAquarium publication requires a project in Personal Cloud. See [Publish a project in Aquarium](${aquariumProcedureUrl}) for prerequisites, submission steps, and review states.`,
    exists: 'Both pages explain how to publish. Aquarium has the full procedure and the review states.',
    change: "I'd keep the Personal Cloud requirement in Cloud Sync and link to the Aquarium procedure.",
    benefit: 'Readers can find the whole procedure in one place.',
    reuse: 'The existing Aquarium steps and review states give contributors one source to update.',
    status: 'The proposal points to the existing Aquarium publication procedure.',
  },
  {
    id: 'task-order',
    label: 'Aquarium task order',
    title: 'Put blockers before submission steps',
    source: `${docsBase}/zoo-design-studio/features/data-management/aquarium`,
    ...aquariumComparison,
    exists: 'Aquarium lists the requirements after the steps and explains the review states elsewhere on the page.',
    change: "I'd move the requirements above the steps and end with what the reader should see.",
    benefit: 'Readers can fix a KCL error before they start and look for Pending Review after they submit.',
    reuse: 'The current prerequisites, steps, and status table all have a place in the new order.',
    status: 'Proposed sequence based on the published procedure.',
  },
  {
    id: 'terminology',
    label: 'Project Libraries terms',
    title: 'Use the existing application taxonomy',
    source: `${docsBase}/zoo-design-studio/features/data-management/project-libraries`,
    current: `The ZDS home page is organized into libraries...\n\n[Zoo's Cloud Sync service](${librariesUrl})`,
    proposed: `Home uses project libraries to keep different areas of work separate.\n\n[Zoo's Cloud Sync service](${syncUrl})`,
    exists: 'The engineering glossary defines Home as the complete interface and Project Browser as its central element.',
    change: "I'd use Home in the opening and fix the Cloud Sync link, which points back to Project Libraries in the source I reviewed.",
    benefit: 'Readers know which part of the interface the page means. The link takes them to Cloud Sync.',
    reuse: 'The contributor guide can use the engineering glossary as its source for both interface terms.',
    status: 'Zoo owns the glossary definitions. The wording and link changes are proposals.',
  },
  {
    id: 'organization',
    label: 'Cloud Sync outline',
    title: 'Separate workflows, risk information, and settings',
    source: `${docsBase}/zoo-design-studio/features/data-management/cloud-sync`,
    current: `Getting Started\nCommon Workflows\nCommon Questions\n  storage, privacy, cache, files, offline work, warnings\nRelated`,
    proposed: `How Cloud Sync Works\nStart with Personal Cloud\nUse, conflict, and local-only tasks\nStorage, Privacy, and Offline Work\nTroubleshoot Project Identity\nTurn Off the Cloud Sync Plug-in\nRelated`,
    exists: 'Cloud Sync explains how to make a project local-only in a workflow and how to turn off the plug-in in a question near the end.',
    change: "I'd give each action its own heading and group the questions about storage, privacy, and offline work.",
    benefit: 'A reader can find the instructions for a single project or for the plug-in setting.',
    reuse: 'Keep the existing workflows and warnings with the actions they describe.',
    status: 'Storage, privacy, and recovery details still need product review.',
  },
  {
    id: 'accessibility',
    label: 'Zookeeper image text',
    title: 'Describe the visible task and result',
    source: `${docsBase}/zoo-design-studio/zookeeper`,
    current: `![Image](/documentation-assets/pages/zookeeper/zookeeper-doc-4.jpeg)`,
    proposed: `![Zookeeper reports center-of-mass coordinates for a bottle-shaped model](/documentation-assets/pages/zookeeper/zookeeper-doc-4.jpeg)`,
    exists: 'The Model-Aware Tools section shows Zookeeper reporting the center of mass. The screenshot uses “Image” as its text alternative.',
    change: 'I checked the screenshot and wrote a description of what Zookeeper reports.',
    benefit: 'A screen-reader user can tell what the screenshot demonstrates.',
    reuse: 'Keep the screenshot and use the surrounding explanation to decide which visible details matter.',
    status: 'This description is for the screenshot that shows the center-of-mass result. Review the image again if Zoo replaces it.',
  },
  {
    id: 'api',
    label: 'Engine API opening',
    title: 'Start with what the Engine API does',
    source: `${docsBase}/developer-tools/engine-api`,
    current: `The Engine API is a web-based programming interface for software developers to interact with a new CAD kernel on powerful remote computers.`,
    proposed: `The Engine API lets developers run CAD operations on Zoo's remote CAD engine. Use the web API directly or use a generated SDK for a supported language.`,
    exists: 'The page already describes the web protocol, generated SDKs, remote execution, quickstart, and reference.',
    change: "I'd start with where the CAD operations run and how a developer can call the API.",
    benefit: 'A developer can decide whether to start with the quickstart or go straight to the reference.',
    reuse: 'Keep the explanation of remote execution and the links to the quickstart and reference.',
    status: 'The wording about SDKs and updates still needs product review.',
  },
];

function Status({children, tone = 'proposal'}) {
  return <span className={`${styles.status} ${styles[`status_${tone}`]}`}>{children}</span>;
}

function ExternalLink({href, children}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function CopyButton({text}) {
  const [result, setResult] = useState('');

  async function copy() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        const copied = document.execCommand('copy');
        textarea.remove();
        if (!copied) throw new Error('Copy command failed.');
      }
      setResult('Copied');
    } catch {
      setResult('Select and copy the source manually');
    }
  }

  return (
    <span className={styles.copyControl}>
      <button className={styles.copyButton} type="button" onClick={copy}>
        Copy source
      </button>
      <span className={styles.copyResult} aria-live="polite">
        {result}
      </span>
    </span>
  );
}

function SourceNote({href, children}) {
  return (
    <p className={styles.sourceNote}>
      <span>Source</span> <ExternalLink href={href}>{children}</ExternalLink>
    </p>
  );
}

function GuideTopic({topicId}) {
  const topic = guideTopicMap[topicId];
  const revisions = generated.revisions;

  if (topicId === 'ownership') {
    return (
      <>
        <GuideHeading topic={topic}>
          Find the file that owns the information before you edit. The next build that generates a copy can overwrite a change to that copy.
        </GuideHeading>
        <div className={styles.tableScroll}>
          <table>
            <thead><tr><th>Documentation</th><th>Authoritative source</th><th>Contributor action</th></tr></thead>
            <tbody>
              {generated.ownershipRows.map((row) => (
                <tr key={row.Documentation}>
                  <td>{row.Documentation}</td>
                  <td><code>{row['Authoritative source']}</code></td>
                  <td>{row.Action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <SourceNote href={generated.sourceLinks.documentationOwnership}>Repository ownership instructions at the reviewed revision</SourceNote>
      </>
    );
  }

  if (topicId === 'validation') {
    return (
      <>
        <GuideHeading topic={topic}>
          Run the checks in the repository where you made the change. If that repository generates the content, run its generation workflow before you build the docs.
        </GuideHeading>
        <div className={styles.commandList}>
          {generated.validationRows.map((row) => (
            <article key={row.Command}>
              <code>{row.Command}</code>
              <p>{row['What it checks']}</p>
            </article>
          ))}
        </div>
        <p className={styles.caution}>Check the rendered page if you have preview access. The public build validates the source. Zoo uses a separate renderer for the published pages.</p>
      </>
    );
  }

  if (topicId === 'design-glossary') {
    return (
      <>
        <GuideHeading topic={topic}>
          Use Home for the full project-selection interface and Project Browser for the component within it. Introduce Zoo Design Studio in full before using an abbreviation when the reader needs it.
        </GuideHeading>
        <dl className={styles.definitionList}>
          {generated.applicationGlossary.map((entry) => (
            <div key={entry.term}><dt>{entry.term}</dt><dd>{entry.definition}</dd></div>
          ))}
        </dl>
        <SourceNote href={generated.sourceLinks.applicationGlossary}>
          KittyCAD/modeling-app at {revisions['KittyCAD/modeling-app'].slice(0, 12)}
        </SourceNote>
      </>
    );
  }

  if (topicId === 'kcl-glossary') {
    return (
      <>
        <GuideHeading topic={topic}>
          Check the KCL glossary when you need to distinguish a segment in a sketch from an edge on a body.
        </GuideHeading>
        <dl className={styles.definitionList}>
          {generated.kclGlossary.map((entry) => (
            <div key={entry.term}>
              <dt>{entry.term} <small>{entry.group}</small></dt>
              <dd>{entry.definition}{entry.avoid && <span className={styles.avoid}>Avoid: {entry.avoid}</span>}</dd>
            </div>
          ))}
        </dl>
        <SourceNote href={generated.sourceLinks.kclGlossary}>
          KittyCAD/modeling-app at {revisions['KittyCAD/modeling-app'].slice(0, 12)}
        </SourceNote>
      </>
    );
  }

  if (topicId === 'metadata') {
    return (
      <>
        <GuideHeading topic={topic}>
          Check the public schema for required fields and accepted values. Read the title and excerpt in context when you review the page.
        </GuideHeading>
        <div className={styles.tableScroll}>
          <table>
            <thead><tr><th>Field</th><th>Type</th><th>Required</th><th>Allowed values</th></tr></thead>
            <tbody>
              {generated.metadataFields.map((row) => (
                <tr key={row.Field}><td><code>{row.Field}</code></td><td>{row.Type}</td><td>{row.Required}</td><td>{row['Allowed values'] || 'Not restricted'}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p><Status tone="recommended">{statusLabels.recommended}</Status></p>
        <p>Write a descriptive page title and a useful, nonempty excerpt. Give the reader enough information to decide whether to open the page. A generated KCL excerpt belongs in the source comments or generator.</p>
        <p>The Contentlayer schema requires strings for <code>title</code> and <code>excerpt</code> and accepts empty strings.</p>
        <SourceNote href={generated.sourceLinks.metadataSchema}>Public Contentlayer Doc schema</SourceNote>
      </>
    );
  }

  if (topicId === 'components') {
    return (
      <>
        <GuideHeading topic={topic}>
          These are the component uses I could confirm in the public source.
        </GuideHeading>
        <div className={styles.tableScroll}>
          <table>
            <thead><tr><th>Component</th><th>Information it presents</th><th>Contributor action</th></tr></thead>
            <tbody>
              {generated.componentRows.map((row) => (
                <tr key={row.Component}><td><code>{row.Component}</code></td><td>{row['Information it presents']}</td><td>{row['Contributor action']}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.caution}>Confirm new component properties with the website owner. Then check keyboard, screen-reader, and responsive behavior in the rendered page.</p>
      </>
    );
  }

  if (topicId === 'images') {
    return (
      <>
        <GuideHeading topic={topic}>
          Describe what an informative image shows in context. For a decorative image, use empty alternative text.
        </GuideHeading>
        <ol className={styles.steps}>
          <li><strong>Existing requirement.</strong> Match <code>aspect</code> to the source dimensions or their equivalent ratio. Use <code>frameAspect</code> when the frame needs a different shape.</li>
          <li>Describe the task, state, or result that matters in the section.</li>
          <li>Run the image check and the documentation build.</li>
          <li>Replace generic text such as “Image” or “Screenshot.” If two Cloud Sync screenshots show different states, give each its own description. Inspect the screenshots before writing those descriptions.</li>
        </ol>
        <div className={styles.miniComparison}>
          <div><span>Current</span><code>![Image](.../zookeeper-doc-4.jpeg)</code></div>
          <div><span>Proposed after visual review</span><code>![Zookeeper reports center-of-mass coordinates for a bottle-shaped model](.../zookeeper-doc-4.jpeg)</code></div>
        </div>
        <SourceNote href={generated.sourceLinks.imageGuidance}>Public image-frame guidance</SourceNote>
      </>
    );
  }

  const proposalContent = {
    'feature-template': [
      'Start with frontmatter and a direct definition. Add the sections that fit the feature. Project Browser starts with a capability list, Cloud Sync needs workflows and questions, and Engine API gives the reader next steps.',
      'Start with the feature and how-to templates. Add tutorial, reference, troubleshooting, and release templates when writers have a recurring need for them.',
    ],
    'how-to-template': [
      'State the task and expected outcome. Put prerequisites and important consequences before the actions they affect. Use numbered steps.',
      'Show how to verify the result when readers need a check. Add troubleshooting, recovery, or related links when they help readers finish the task.',
      <>Put the <ExternalLink href={aquariumUrl}>Aquarium</ExternalLink> requirements before submission. For <ExternalLink href={browserUrl}>Project Browser</ExternalLink>, show where to find the duplicate. For a <ExternalLink href={syncUrl}>Cloud Sync</ExternalLink> handoff, show readers which status to check before switching devices.</>,
    ],
    headings: [
      'Use title case for section headings in new and updated docs. Update inconsistent headings as you edit, and check inbound anchor links before changing a heading.',
      'Start task headings with an action verb. Use headings such as “Use a Project on Another Device,” “Resolve a Sync Conflict,” “Move a Project Between Libraries,” “Publish a Project,” and “Check Publication Status.”',
      'Preserve official product names, exact labels, and technical identifiers. This recommendation follows the dominant heading convention in Zoo’s handwritten docs.',
    ],
    labels: [
      <>Use bold for visible controls and selectable options. Match the interface wording and capitalization. For example, select <strong>Separate project copies</strong> in <ExternalLink href={syncUrl}>Cloud Sync</ExternalLink>, <strong>Move to library</strong> in <ExternalLink href={librariesUrl}>Project Libraries</ExternalLink>, <strong>Duplicate project</strong> in <ExternalLink href={browserUrl}>Project Browser</ExternalLink>, or <strong>Submit for review</strong> in <ExternalLink href={aquariumUrl}>Aquarium</ExternalLink>.</>,
      <>Use inline code for commands, filenames, paths, parameters, configuration values, and identifiers. For example, run <code>npm run check:images</code>.</>,
      <>Separate navigation choices with <code>&gt;</code>, as in <strong>Settings</strong> &gt; <strong>User</strong> &gt; <strong>App</strong> &gt; <strong>Libraries</strong>. For shortcuts, join simultaneous keys with <code>+</code> and give platform variants separately. Verify any unconfirmed label or shortcut in the product before publication.</>,
    ],
    writing: [
      'Start with what the product does, how it works, and what the reader can do with it. In Engine API, explain remote CAD execution before describing the web API and SDKs. In Zookeeper, show the user task and the visible result.',
      'Remove competitor criticism, unsupported performance comparisons, and unverified roadmap promises. Keep personality when it helps the reader understand or use the product.',
    ],
    links: [
      <>Use descriptive link text and current canonical routes for new and updated links. In <ExternalLink href={librariesUrl}>Project Libraries</ExternalLink>, “Cloud Sync” should lead to the <ExternalLink href={syncUrl}>Cloud Sync</ExternalLink> page.</>,
      'Link contextual tasks and concepts where readers need them and use “Related” for a list of related topics. Check redirects and inbound anchors before changing a route or heading. Record working redirects separately from broken destinations.',
    ],
    claims: [
      'Verify behavior, availability, security, pricing, storage, privacy, deletion, and recovery with product evidence or the responsible engineer. Before a destructive action, explain what changes locally and remotely, whether the action can be undone, and how to recover if possible.',
      <>For a move from Personal Cloud, verify what happens to the local copy, cloud copy, and any public model before documenting the warning. The <ExternalLink href={librariesUrl}>Project Libraries</ExternalLink> and <ExternalLink href={aquariumUrl}>Aquarium</ExternalLink> pages give the starting evidence.</>,
    ],
    accessibility: ['Review headings, link destinations, and the meaning of each image in context. For the Zookeeper screenshot that shows a center-of-mass result, describe that result. For purely decorative images, use empty alternative text.'],
    decisions: [
      'Start with a guide for repository contributors. Keep terminology, metadata, and generated reference content at their current sources. Generate views and keep each source link next to the information it supports.',
      'Before adoption, Zoo needs to name a guide owner and review owner, authorize its location and release process, and confirm whether the production renderer can use the generated pages and components. Obtain authorization before adding build enforcement.',
    ],
  };

  return (
    <>
      <GuideHeading topic={topic} />
      <ul className={styles.proposalList}>
        {proposalContent[topicId].map((item, index) => <li key={index}>{item}</li>)}
      </ul>
      {(topicId === 'feature-template' || topicId === 'how-to-template') && <a href="#templates">Explore and copy the templates</a>}
    </>
  );
}

function GuideHeading({topic, children}) {
  return (
    <header className={styles.panelHeading}>
      <Status tone={topic.status}>{statusLabels[topic.status]}</Status>
      <h3>{topic.label}</h3>
      {children && <p>{children}</p>}
    </header>
  );
}

function StyleGuideExplorer() {
  const [activeTopic, setActiveTopic] = useState('ownership');
  return (
    <div className={styles.guideExplorer}>
      <nav className={styles.guideNav} aria-label="Proposed contributor guide topics">
        {guideGroups.map((group) => (
          <div key={group.label} className={styles.guideGroup}>
            <h3>{group.label}</h3>
            {group.topics.map((topic) => (
              <button
                key={topic.id}
                type="button"
                className={activeTopic === topic.id ? styles.guideButtonActive : styles.guideButton}
                aria-pressed={activeTopic === topic.id}
                onClick={() => setActiveTopic(topic.id)}
              >
                <span>{topic.label}</span>
                <small>{statusLabels[topic.status]}</small>
              </button>
            ))}
          </div>
        ))}
      </nav>
      <article className={styles.guidePanel} aria-live="polite">
        <GuideTopic topicId={activeTopic} />
      </article>
    </div>
  );
}

function TemplatePreview({templateId}) {
  if (templateId === 'feature') {
    return (
      <div className={styles.renderedTemplate}>
        <p className={styles.eyebrow}>Feature overview preview</p>
        <h3>Feature name</h3>
        <p>Define the feature in one or two sentences. State its purpose and scope.</p>
        <h4>What You Can Do <em>Optional</em></h4>
        <ul><li>Current capability</li><li>Current capability</li></ul>
        <h4>How It Works <em>Optional</em></h4>
        <p>Explain only the model that the reader needs.</p>
        <h4>Primary Task <em>Optional</em></h4>
        <ol><li>Use the exact interface label.</li><li>State the next action.</li><li>State the expected result.</li></ol>
        <h4>Limits and Data Effects <em>Optional</em></h4>
        <p>Put move, delete, and recovery information near the action.</p>
        <h4>Related</h4>
        <ul><li>Related concept</li><li>Related task</li></ul>
      </div>
    );
  }
  return (
    <div className={styles.renderedTemplate}>
      <p className={styles.eyebrow}>How-to guide preview</p>
      <h3>Verb + object</h3>
      <p>State the goal and expected result in one or two sentences.</p>
      <h4>Before You Begin</h4>
      <ul><li>Blocking prerequisite</li><li>Required access or file state</li></ul>
      <h4>Complete the Task</h4>
      <ol><li>Give the start location and exact control.</li><li>State the next action.</li><li>State the final action.</li></ol>
      <h4>Verify the Result</h4>
      <p>State the visible status, output, or other success check.</p>
      <h4>If You Need to Undo the Change <em>Optional</em></h4>
      <p>State availability, local and remote effects, and the recovery action.</p>
    </div>
  );
}

function ExampleViews({label, view, setView, sourceLabel = 'Source', children}) {
  return (
    <>
      <div className={styles.tabRow} role="group" aria-label={label}>
        {[['preview', 'Rendered preview'], ['source', sourceLabel]].map(([id, text]) => (
          <button
            key={id}
            type="button"
            aria-pressed={view === id}
            className={view === id ? styles.tabActive : styles.tabButton}
            onClick={() => setView(id)}
          >
            {text}
          </button>
        ))}
      </div>
      {children}
    </>
  );
}

function TemplateExplorer() {
  const [activeTemplate, setActiveTemplate] = useState('feature');
  const [view, setView] = useState('preview');
  const templateDetails = {
    feature: {
      title: 'Feature Overview',
      required: 'Frontmatter, an opening definition, and at least one section that helps the reader use the feature.',
      optional: 'Capabilities, how the feature works, tasks, limits, common questions, next steps, and related topics.',
      examples: "I took the short definition from the pattern in Project Browser. I'd give Cloud Sync room for workflows and questions. In Project Libraries, I'd make the storage types and deletion effects easy to find.",
      topics: ['Cloud Sync', 'Project Libraries'],
    },
    howTo: {
      title: 'How-to Guide',
      required: 'Frontmatter, task goal and outcome, and numbered steps. Put any prerequisites and significant consequences before the affected steps.',
      optional: 'A result check when useful, plus applicable recovery, troubleshooting, and related topics.',
      examples: 'Aquarium shows which prerequisites to check. Project Browser shows how the duplicate is named. Cloud Sync gives readers a status to look for before they switch devices.',
      topics: ['Aquarium publication', 'Project Browser duplication', 'Cloud Sync across devices'],
    },
  };
  const detail = templateDetails[activeTemplate];
  const source = generated.templates[activeTemplate === 'feature' ? 'feature' : 'howTo'];

  return (
    <div className={styles.templateExplorer}>
      <div className={styles.switcher} role="group" aria-label="Select a documentation template">
        {Object.entries(templateDetails).map(([id, item]) => (
          <button key={id} type="button" className={activeTemplate === id ? styles.switchActive : styles.switchButton} aria-pressed={activeTemplate === id} onClick={() => {setActiveTemplate(id); setView('preview');}}>{item.title}</button>
        ))}
      </div>
      <div className={styles.templateMeta}>
        <div><span>Required</span><p>{detail.required}</p></div>
        <div><span>Optional</span><p>{detail.optional}</p></div>
        <div><span>Existing patterns</span><p>{detail.topics.join(' · ')}</p></div>
      </div>
      <p className={styles.templateExplanation}>{detail.examples}</p>
      <ExampleViews label={`${detail.title} view`} view={view} setView={setView} sourceLabel="MDX source">
      <div className={styles.templateBody}>
        {view === 'preview' ? <TemplatePreview templateId={activeTemplate} /> : (
          <>
            <div className={styles.codeHeader}><span>Reusable MDX</span><CopyButton text={source} /></div>
            <pre className={styles.codeBlock}><code>{source}</code></pre>
          </>
        )}
      </div>
      </ExampleViews>
    </div>
  );
}

function ReaderPathExplorer() {
  const [activePath, setActivePath] = useState(readerPaths[0].id);
  const path = readerPaths.find((item) => item.id === activePath);
  return (
    <div className={styles.pathExplorer}>
      <div className={styles.switcher} role="group" aria-label="Select a reader path">
        {readerPaths.map((item) => <button key={item.id} type="button" className={activePath === item.id ? styles.switchActive : styles.switchButton} aria-pressed={activePath === item.id} onClick={() => setActivePath(item.id)}>{item.label}</button>)}
      </div>
      <p className={styles.pathIntro}>{path.intro}</p>
      <ol className={styles.pathList}>
        {path.topics.map((topic, index) => (
          <li key={topic.name}>
            <span className={styles.pathNumber}>{index + 1}</span>
            <div><h3><ExternalLink href={topic.url}>{topic.name}</ExternalLink></h3><p>{topic.purpose}</p></div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function OutlineExplorer() {
  const [activeOutline, setActiveOutline] = useState(topicOutlines[0].id);
  const topic = topicOutlines.find((item) => item.id === activeOutline);
  return (
    <div className={styles.outlineExplorer}>
      <div className={styles.topicButtons} role="group" aria-label="Select a topic outline">
        {topicOutlines.map((item) => <button key={item.id} type="button" className={activeOutline === item.id ? styles.topicButtonActive : styles.topicButton} aria-pressed={activeOutline === item.id} onClick={() => setActiveOutline(item.id)}>{item.label}</button>)}
      </div>
      <header className={styles.outlineHeader}>
        <div><Status>Proposed organization</Status><h3>{topic.label}</h3></div>
        <ExternalLink href={topic.url}>Open current Zoo topic</ExternalLink>
      </header>
      <div className={styles.outlineComparison}>
        <section><h4>Current outline</h4><ul>{topic.current.map((item) => <li key={item}>{item}</li>)}</ul></section>
        <section><h4>Proposed outline</h4><ul>{topic.proposed.map((item) => <li key={item}>{item}</li>)}</ul></section>
      </div>
      <div className={styles.actionList}>
        {topic.actions.map(([action, text]) => <div key={`${action}-${text}`}><span>{action}</span><p>{text}</p></div>)}
      </div>
      <p className={styles.caution}>This outline does not require a new page, file move, or URL change.</p>
    </div>
  );
}

function ImprovementExplorer() {
  const [activeImprovement, setActiveImprovement] = useState(improvements[0].id);
  const [view, setView] = useState('preview');
  const item = improvements.find((improvement) => improvement.id === activeImprovement);
  return (
    <div className={styles.improvementExplorer}>
      <div className={styles.improvementNav} role="group" aria-label="Select a documentation improvement">
        {improvements.map((improvement) => <button key={improvement.id} type="button" className={activeImprovement === improvement.id ? styles.improvementButtonActive : styles.improvementButton} aria-pressed={activeImprovement === improvement.id} onClick={() => {setActiveImprovement(improvement.id); setView('preview');}}>{improvement.label}</button>)}
      </div>
      <article className={styles.improvementPanel}>
        <header className={styles.outlineHeader}>
          <div><Status>{statusLabels.proposal}</Status><h3>{item.title}</h3></div>
          <ExternalLink href={item.source}>Open current Zoo topic</ExternalLink>
        </header>
        <ExampleViews label="Documentation comparison view" view={view} setView={setView}>
          <p className={styles.comparisonNote}>Abridged examples based on Zoo's public documentation. The current version preserves the relevant order or wording.</p>
          <div className={styles.beforeAfter}>
            {['current', 'proposed'].map((version) => (
              <section key={version}>
                <h4>{version === 'current' ? 'Current' : 'Proposed'}</h4>
                {view === 'source' ? <pre><code>{item[version]}</code></pre> : (
                  <ImprovementPreview
                    item={item}
                    proposed={version === 'proposed'}
                    aquariumProcedureUrl={aquariumProcedureUrl}
                    cloudSyncUrl={syncUrl}
                  />
                )}
              </section>
            ))}
          </div>
        </ExampleViews>
        <dl className={styles.changeSummary}>
          <div><dt>What already exists</dt><dd>{item.exists}</dd></div>
          <div><dt>What I would change</dt><dd>{item.change}</dd></div>
          <div><dt>Reader or contributor benefit</dt><dd>{item.benefit}</dd></div>
          <div><dt>What stays or is reused</dt><dd>{item.reuse}</dd></div>
        </dl>
        <p className={styles.statusLine}>{item.status}</p>
      </article>
    </div>
  );
}

function ZooProposalPage() {
  const page = useRef(null);
  const sectionNav = useRef(null);
  const pageTitle = 'Building on What Zoo Already Has';
  const description = "An independent proposal to organize and reuse Zoo's existing documentation through a contributor style guide, reusable templates, and focused improvements.";

  useEffect(() => {
    const nav = sectionNav.current;
    const updateOffset = () => page.current?.style.setProperty('--zoo-section-nav-height', `${nav.offsetHeight}px`);
    updateOffset();
    const observer = new ResizeObserver(updateOffset);
    observer.observe(nav);
    return () => observer.disconnect();
  }, []);

  return (
    <Layout title={pageTitle} description={description}>
      <Head>
        <meta name="robots" content="noindex" />
        <meta name="twitter:title" content={`${pageTitle} | Adam Pugh`} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image:alt" content="Adam Pugh. Technical Writing, Documentation Systems & Operations." />
      </Head>
      <main ref={page} className={styles.page}>
        <header className={styles.hero}>
          <div className={styles.heroInner}>
            <h1>Building on What Zoo Already Has</h1>
            <p className={styles.thesis}>Documentation standards often exist everywhere except in a style guide.</p>
            <div className={styles.heroCopy}>
              <p>While reviewing Zoo's documentation, I looked for a style guide to help ensure my changes were consistent with existing practices. I found much of the information that would belong in one scattered across engineering glossaries, content schemas, repository instructions, and validation scripts.</p>
              <p>This reminded me of work I did at Jack Henry. When working with newly acquired companies, I would use their existing documentation to show how our team could organize, structure, and improve their content.</p>
              <p>I've taken a similar approach with Zoo. My recommendation is to make better use of the information Zoo already has.</p>
              <p>Explore the proposed style guide, reusable templates, information architecture, and documentation improvements below.</p>
            </div>
          </div>
        </header>

        <nav ref={sectionNav} className={styles.sectionNav} aria-label="Proposal sections">
          <a href="#style-guide">Style Guide</a>
          <a href="#templates">Reusable Templates</a>
          <a href="#information-architecture">Information Architecture</a>
          <a href="#improvements">Documentation Improvements</a>
        </nav>

        <section aria-labelledby="style-guide" className={`${styles.section} ${styles.firstSection}`}>
          <header className={styles.sectionHeading}>
            <h2 id="style-guide" tabIndex={-1}>Proposed Documentation Style Guide</h2>
            <p>Say you're updating Project Libraries. You can use the guide to find the file to edit, check what Zoo calls Home, and see which checks to run. The glossary definitions and metadata fields come from the sources Zoo already maintains.</p>
          </header>
          <StyleGuideExplorer />
        </section>

        <section aria-labelledby="templates" className={`${styles.section} ${styles.sectionTinted}`}>
          <header className={styles.sectionHeading}>
            <h2 id="templates" tabIndex={-1}>Reusable Documentation Templates</h2>
            <p>Project Browser starts with a short definition. Aquarium shows why a procedure needs prerequisites and a way to check the result. I used those pages to draft a feature overview and a how-to guide you can preview or copy as MDX.</p>
          </header>
          <TemplateExplorer />
        </section>

        <section aria-labelledby="information-architecture" className={styles.section}>
          <header className={styles.sectionHeading}>
            <h2 id="information-architecture" tabIndex={-1}>Information Architecture</h2>
            <p>To share a project, you might need to find it in Project Browser, check which library holds it, and make sure it syncs before you submit it to Aquarium. I'd connect the pages that explain those steps at their existing URLs.</p>
          </header>
          <ReaderPathExplorer />
          <div className={styles.subsectionHeading}>
            <h3>Explore current and proposed outlines</h3>
          </div>
          <OutlineExplorer />
        </section>

        <section aria-labelledby="improvements" className={`${styles.section} ${styles.sectionTinted}`}>
          <header className={styles.sectionHeading}>
            <h2 id="improvements" tabIndex={-1}>Documentation Improvements</h2>
            <p>In the source I reviewed, the Cloud Sync link in Project Libraries sent me back to Project Libraries. The fix is one link. The other examples show what I'd change when the issue is the order of a procedure, a screenshot description, or the opening of a page.</p>
          </header>
          <ImprovementExplorer />
        </section>

        <section className={`${styles.section} ${styles.methodology}`}>
          <details>
            <summary>Methodology, sources, and limits</summary>
            <div className={styles.methodologyBody}>
              <h2>Evidence behind the proposal</h2>
              <p>I used an automated inventory to count and classify 587 Markdown and MDX pages at fixed public revisions. I read the repository instructions and engineering sources, then checked selected pages by hand. That let me examine questions the inventory couldn't answer, such as what a screenshot was meant to show.</p>
              <div className={styles.evidenceGrid}>
                <div><span>Corpus</span><strong>587 pages</strong><p>199 handwritten, 368 generated, and 20 mirrored.</p></div>
                <div><span>Route check</span><strong>587 matches</strong><p>Every in-scope source page matched its saved sitemap route.</p></div>
                <div><span>Heading evidence</span><strong>726 of 795</strong><p>Classifiable H2 through H4 headings in handwritten pages used title case. I recommend keeping that convention for new and updated docs.</p></div>
              </div>
              <h3>Repository revisions</h3>
              <ul>
                <li><ExternalLink href="https://github.com/KittyCAD/documentation/tree/7ef08f31fb1d51e40941bd226048e1b24e8d6309">KittyCAD/documentation at 7ef08f31fb1d</ExternalLink></li>
                <li><ExternalLink href="https://github.com/KittyCAD/modeling-app/tree/6d9115b01dced7557035def5a9e17112ba810152">KittyCAD/modeling-app at 6d9115b01dce</ExternalLink></li>
                <li><ExternalLink href="https://github.com/KittyCAD/cli/tree/3763540825927612aab54b585ea2a3bc7433c302">KittyCAD/cli at 376354082592</ExternalLink></li>
              </ul>
              <p><a href="/zoo-source-notices.txt">Zoo source license notices</a></p>
              <h3>Validation and limits</h3>
              <p>The three proposed page changes passed the public documentation build, metadata tests, and image checks at the reviewed revision. The generated guide pages passed the public build too. A preview in Zoo's production renderer still needs a separate check.</p>
              <p>This review used public sources. I'd ask Zoo to verify storage and recovery behavior, plan details, and any claims about future releases before applying the edits.</p>
              <p className={styles.provenance}>The generated references use the source snapshot reviewed on {generated.sourceReviewDate}.</p>
            </div>
          </details>
          <p className={styles.disclaimer}>An independent documentation proposal based on publicly available Zoo information. The proposed changes have not been adopted or approved by Zoo.</p>
        </section>
      </main>
    </Layout>
  );
}

export default ZooProposalPage;
