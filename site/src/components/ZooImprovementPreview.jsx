import React from 'react';

const prerequisites = [
  'Sign in to Zoo and set a username on your account.',
  'Open a KCL file that contains code and has no errors.',
];
const submitSteps = [
  'Open the project in Zoo Design Studio.',
  'Select **Publish** in the Top Bar.',
  'Add a title and description.',
  'Choose one or more Aquarium categories.',
  'Read the Aquarium terms and select **Submit for review**.',
];
const directoryNote = 'If your project is in a directory-type library, successful submission moves its folder into Personal Cloud.';
const verifyReview = 'Look for **Pending Review** in Zoo Design Studio.';

const markdownList = (items, ordered = false) =>
  items.map((item, i) => `${ordered ? i + 1 + '.' : '-'} ${item}`).join('\n');

export const aquariumComparison = {
  current: [
    '### Publish a project',
    markdownList(submitSteps, true),
    'Before publishing:',
    markdownList(prerequisites),
    directoryNote,
  ].join('\n\n'),
  proposed: [
    '### Before You Begin',
    markdownList(prerequisites),
    directoryNote,
    '### Submit for Review',
    markdownList(submitSteps, true),
    '### Verify the Result',
    verifyReview,
  ].join('\n\n'),
};

function boldControls(text) {
  // The authored lines above use bold only for the exact control or status.
  return text.split('**').map((part, i) => i % 2 ? <strong key={i}>{part}</strong> : part);
}

function AquariumPrerequisites({proposed}) {
  return (
    <>
      {proposed ? <h5>Before You Begin</h5> : <p>Before publishing:</p>}
      <ul>{prerequisites.map((item) => <li key={item}>{item}</li>)}</ul>
      <p>{directoryNote}</p>
    </>
  );
}

export function ImprovementPreview({item, proposed, aquariumProcedureUrl, cloudSyncUrl}) {
  switch (item.id) {
    case 'task-order':
      return (
        <>
          {proposed && <AquariumPrerequisites proposed />}
          <h5>{proposed ? 'Submit for Review' : 'Publish a project'}</h5>
          <ol>{submitSteps.map((step) => <li key={step}>{boldControls(step)}</li>)}</ol>
          {proposed ? (
            <><h5>Verify the Result</h5><p>{boldControls(verifyReview)}</p></>
          ) : <AquariumPrerequisites />}
        </>
      );
    case 'reuse':
      return proposed ? (
        <>
          <h5>Publish a Project to Aquarium</h5>
          <p>Aquarium publication requires a project in Personal Cloud. See <a href={aquariumProcedureUrl}>Publish a project in Aquarium</a> for prerequisites, submission steps, and review states.</p>
        </>
      ) : (
        <>
          <h5>Publish To Our Project Showcase</h5>
          <ol>
            <li>Open the project and select <strong>Publish</strong>.</li>
            <li>Fill in the Aquarium submission and send it for review.</li>
            <li>Wait for <strong>Published</strong>.</li>
            <li>Share the public Aquarium URL.</li>
          </ol>
        </>
      );
    case 'terminology':
      return (
        <>
          <p>{proposed ? 'Home uses project libraries to keep different areas of work separate.' : 'The ZDS home page is organized into libraries...'}</p>
          {proposed
            ? <p>The existing link text for <a href={cloudSyncUrl}>Zoo’s Cloud Sync service</a> now leads to Cloud Sync.</p>
            : <p>The link text for “Zoo’s Cloud Sync service” leads back to Project Libraries.</p>}
        </>
      );
    case 'organization':
      return <ul>{(proposed ? item.proposed : item.current).split('\n').map((heading) => (
        <li key={heading}>{heading.trim()}</li>
      ))}</ul>;
    case 'accessibility':
      return proposed
        ? <p>Screenshot description: Zookeeper reports center-of-mass coordinates for a bottle-shaped model.</p>
        : <p>Screenshot description: Image</p>;
    default:
      return <p>{proposed ? item.proposed : item.current}</p>;
  }
}
