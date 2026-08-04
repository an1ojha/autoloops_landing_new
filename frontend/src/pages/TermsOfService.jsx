import React from 'react';
import LegalPage, { LegalSection, LegalLink, Mono } from '../components/legal/LegalPage';
import ArrowList from '../components/common/ArrowList';

const intro = (
  <>
    By using <Mono>agent.autoloops.ai</Mono> or <Mono>upskill.autoloops.ai</Mono>, you agree to these terms. Plain English first; the legalese is short.
  </>
);

const TermsOfService = () => {
  return (
    <LegalPage title="terms of service." intro={intro}>
      <LegalSection num="01" label="What we provide">
        <p>
          Autoloops operates a general-purpose AI agent platform. Each account gets a persistent workspace where an agent runs tasks, remembers context across sessions, schedules itself, and authors its own skills the more you use it.
        </p>
        <p>
          We also operate <Mono>upskill</Mono> — a public, MIT-licensed registry of skills that any AI agent can search, install, and follow.
        </p>
      </LegalSection>

      <LegalSection num="02" label="Your account">
        <ArrowList
          className="pt-1"
          items={[
            'You\'re responsible for keeping your credentials safe.',
            "You're responsible for the actions your agent takes on connected accounts (Gmail, Slack, GitHub, Linear, etc.).",
            'You must have authority to connect any third-party account you link.',
            'One account per individual or organization — no resale.',
          ]}
        />
      </LegalSection>

      <LegalSection num="03" label="What the agent does">
        <p>
          The agent acts on instructions you give it, plus the memory and skills it has accumulated. It may write files, send messages, schedule jobs, and call APIs on connected services. Review high-impact actions before approving them.
        </p>
        <p>
          The agent uses third-party LLM providers (Anthropic, OpenAI). Outputs are probabilistic — they may be wrong, incomplete, or out of date. Don't rely on the agent for legal, medical, or financial decisions.
        </p>
      </LegalSection>

      <LegalSection num="04" label="Acceptable use">
        <p>Don't use Autoloops to:</p>
        <ArrowList
          className="pt-1"
          items={[
            'Send spam, phishing, or malware.',
            'Harass, defame, or harm others.',
            'Violate laws or third-party rights.',
            'Reverse-engineer the platform or scrape it at scale.',
            'Submit skills to upskill that contain malware, secrets, or copyrighted material you don\'t own.',
          ]}
        />
      </LegalSection>

      <LegalSection num="05" label="Your content">
        <p>
          You own your workspace files, conversations, memory entries, and any skills you author. You grant us a limited license to host, process, and display this content as needed to run the service.
        </p>
        <p>
          Skills you publish to upskill are licensed under the terms you specify in the SKILL.md (MIT by default for the registry).
        </p>
      </LegalSection>

      <LegalSection num="06" label="Service availability">
        <p>
          We aim for high uptime but don't guarantee uninterrupted service. We may perform maintenance, change features, or rate-limit usage. We'll give reasonable notice of material changes.
        </p>
      </LegalSection>

      <LegalSection num="07" label="Limitation of liability">
        <p>
          To the maximum extent permitted by law, Autoloops is provided "as is" without warranties. We're not liable for indirect, incidental, or consequential damages, or for actions your agent takes on connected accounts.
        </p>
      </LegalSection>

      <LegalSection num="08" label="Termination">
        <p>
          You can stop using Autoloops at any time. We may suspend accounts that violate these terms. On termination we delete your workspace and conversation history within 30 days; backups are purged within 60.
        </p>
      </LegalSection>

      <LegalSection num="09" label="Changes">
        <p>
          We may update these terms. Material changes will be announced in-product or by email at least 14 days before they take effect.
        </p>
      </LegalSection>

      <LegalSection num="10" label="Contact">
        <p>
          Questions: <LegalLink href="mailto:legal@autoloops.ai">legal@autoloops.ai</LegalLink>.
        </p>
      </LegalSection>
    </LegalPage>
  );
};

export default TermsOfService;
