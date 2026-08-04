import React from 'react';
import LegalPage, { LegalSection, LegalLink, Mono } from '../components/legal/LegalPage';
import ArrowList from '../components/common/ArrowList';

const intro = (
  <>
    Autoloops operates a general-purpose agent platform at <Mono>agent.autoloops.ai</Mono> and a public skill registry at <Mono>upskill.autoloops.ai</Mono>. This policy describes what data we process, why, and the controls you have.
  </>
);

const PrivacyPolicy = () => {
  return (
    <LegalPage title="privacy policy." intro={intro}>
      <LegalSection num="01" label="Workspace data">
        <p>
          Each account runs in a dedicated, isolated container with persistent file storage. Your project files, agent-authored skills, scheduled tasks, and memory entries live in your workspace and are not shared across accounts.
        </p>
        <p>
          Workspace files are stored in object storage (S3) under your account namespace. We do not browse, sample, or train on the contents of your workspace.
        </p>
      </LegalSection>

      <LegalSection num="02" label="Conversation history & memory">
        <p>
          Sessions with your agent are stored so that future sessions can pick up context. We retain message history and tool-call records for as long as your account is active.
        </p>
        <p>
          At session close, an extractor produces typed memory entries (<Mono>user · project · feedback · reference</Mono>) with confidence scores. Entries at confidence ≥0.95 are auto-written; 0.7–0.95 enter a pending-review inbox you control. You can delete or edit any memory entry at any time.
        </p>
      </LegalSection>

      <LegalSection num="03" label="Tool & integration data">
        <p>
          When you connect Gmail, Slack, GitHub, Linear, Notion, Google Calendar, or Telegram, we route the agent's tool calls through Composio. Credentials are scoped to your account and are stored encrypted at rest.
        </p>
        <p>
          We process integration responses only for the duration of the agent's task. We do not retain raw third-party data beyond what's necessary to render the agent's outputs back to you.
        </p>
      </LegalSection>

      <LegalSection num="04" label="Model providers">
        <p>
          The agent uses third-party LLM providers (Anthropic, OpenAI). Your prompts, agent state, and tool outputs may be sent to these providers under their data-handling terms. Where the provider offers no-training endpoints, we use them by default.
        </p>
      </LegalSection>

      <LegalSection num="05" label="upskill (the public registry)">
        <p>
          <Mono>upskill.autoloops.ai</Mono> is a public registry. Searches and inspections are not personally attributed. Three opt-in signals exist, all <Mono>off</Mono> by default:
        </p>
        <ArrowList
          className="pt-2"
          items={[
            'telemetry — sends {skill_id, success/failure, error_code, task_kind}; never linked to install_id',
            'context — sends installed-CLI names and env-var names (never values), to rank skills you can actually run',
            'submissions — enables `upskill submit`; payloads are scrubbed for secrets before upload',
          ]}
        />
      </LegalSection>

      <LegalSection num="06" label="What we don't do">
        <ArrowList
          items={[
            'Train models on your workspace, conversations, or memory.',
            'Sell or rent your data to third parties.',
            'Share data across accounts. Each workspace is isolated.',
            'Read or store env-var values from upskill telemetry — only names.',
          ]}
        />
      </LegalSection>

      <LegalSection num="07" label="Your controls">
        <p>
          Export or delete any workspace, memory entry, or scheduled task at any time. Account deletion removes your workspace and conversation history within 30 days; backups are purged within 60 days.
        </p>
      </LegalSection>

      <LegalSection num="08" label="Contact">
        <p>
          Questions or requests:{' '}
          <LegalLink href="mailto:privacy@autoloops.ai">privacy@autoloops.ai</LegalLink>.
        </p>
      </LegalSection>
    </LegalPage>
  );
};

export default PrivacyPolicy;
