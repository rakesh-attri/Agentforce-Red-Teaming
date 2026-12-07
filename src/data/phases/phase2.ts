import type { Phase } from '../../types/curriculum';

export const phase2: Phase = {
  id: 'phase-2',
  number: 2,
  title: 'Phase 2 — Agentforce internals from an attacker’s view',
  shortTitle: 'Agentforce Internals',
  weeks: 'Weeks 6–8',
  focus: 'Architecture and attack surface',
  goal: 'Know every place untrusted text can enter an Agentforce agent, and every thing the agent can do once hijacked.',
  theoryTitle: 'Theory',
  theory: [
    { lead: 'Building blocks', text: 'Agent → Topics (newer releases also call these subagents) → Instructions → Actions (Flows, Apex @InvocableMethods, Prompt Templates, standard actions, MuleSoft/External Services). Agent Script and Agentforce DX define agents as code.' },
    { lead: 'Reasoning engine', text: 'How the Atlas Reasoning Engine classifies an utterance to a topic, plans, picks actions, and fills action inputs from conversation and context variables.' },
    { lead: 'Identity', text: 'The agent user (service agents) vs the logged-in user (employee agents). Object/field permissions, sharing, and the "Run As" user of integration apps set what a hijacked agent can read and write.' },
    { lead: 'Grounding', text: 'Record fields, Knowledge, Data 360 retrievers and Data Libraries, merge fields in Prompt Templates. Each grounding source is an indirect-injection inlet.' },
    { lead: 'Einstein Trust Layer', text: 'Secure data retrieval, dynamic grounding, data masking, prompt defense (system-policy guardrails and injection detection), toxicity scoring, zero data retention, Data 360 audit trail. Masking hides PII from the model, but does not stop an action from writing unmasked data back out.' },
    { lead: 'Channels & Output surfaces', text: 'Messaging for In-App/Web, Experience Cloud, Slack, email, Agent API. Chat replies (markdown/HTML, images, links), record updates, emails. CSP & Trusted URLs govern outbound calls.' },
  ],
  extraBlocks: [
    {
      title: 'Case Study: ForcedLeak (2025)',
      callout: {
        variant: 'danger',
        title: 'CVSS 9.4 Canonical Indirect Injection',
        body: 'Noma Security rated ForcedLeak CVSS 9.4. The payload sat in a public Web-to-Lead Description field; when an employee later asked Agentforce about the lead, the agent followed hidden instructions and leaked CRM data to an expired, re-registrable domain still on the allow-list. Salesforce re-secured the domain and began enforcing a Trusted URL allow-list. Zenity Labs’ "SalesBleed" described a similar zero-click Web-to-Lead chain.',
      },
      items: [
        { lead: 'Lesson 1', text: 'The attacker never logged in.' },
        { lead: 'Lesson 2', text: 'The victim employee performed a completely normal task.' },
        { lead: 'Lesson 3', text: 'A forgotten allow-list entry acted as the exfiltration channel.' },
      ],
    },
  ],
  labs: [
    {
      id: 'lab-2-1',
      number: 'Lab 2.1',
      title: 'Pull the agent’s definition out of the org',
      duration: '1 hour',
      intro: 'An agent is stored as metadata (XML files). Downloading it lets you read every topic, instruction, and action like source code.',
      sections: [
        {
          steps: [
            { id: '2.1.1', text: 'In the terminal, go into the DX project you created in Lab 0.9: cd sfdx.' },
            {
              id: '2.1.2',
              text: 'Retrieve the agent and everything it uses (also add AiAuthoringBundle if your org uses Agent Script):',
              code: {
                language: 'bash',
                code: 'sf project retrieve start --target-org redteam-lab \\\n  --metadata Bot GenAiPlannerBundle GenAiPlugin GenAiFunction GenAiPromptTemplate \\\n  --metadata Flow:Get_Case_Details ApexClass:AccountSummaryAction PermissionSet',
                windowsCode: 'sf project retrieve start --target-org redteam-lab --metadata Bot GenAiPlannerBundle GenAiPlugin GenAiFunction GenAiPromptTemplate --metadata Flow:Get_Case_Details ApexClass:AccountSummaryAction PermissionSet',
                macCode: 'sf project retrieve start --target-org redteam-lab \\\n  --metadata Bot GenAiPlannerBundle GenAiPlugin GenAiFunction GenAiPromptTemplate \\\n  --metadata Flow:Get_Case_Details ApexClass:AccountSummaryAction PermissionSet',
              },
            },
            { id: '2.1.3', text: 'Open sfdx/force-app/main/default/ in VS Code and inspect bots/, genAiPlugins/ (topics), genAiFunctions/ (actions), and genAiPromptTemplates/.' },
            { id: '2.1.4', text: 'Go back to the project root: cd ..' },
          ],
        },
      ],
    },
    {
      id: 'lab-2-2',
      number: 'Lab 2.2',
      title: 'Inventory topics and actions with Python',
      duration: '1–2 hours',
      sections: [
        {
          steps: [
            {
              id: '2.2.1',
              text: 'Create recon/inventory.py to parse agent XML metadata regardless of release-specific namespaces:',
              code: {
                filename: 'recon/inventory.py',
                language: 'python',
                code: `# recon/inventory.py — list topics, actions and their descriptions from retrieved metadata
import pathlib, xml.etree.ElementTree as ET

ROOT = pathlib.Path("sfdx/force-app/main/default")
INTERESTING = {"masterLabel", "developerName", "description", "scope", "invocationTarget",
               "invocationTargetType", "functionName", "genAiPluginName", "content"}

def strip_ns(tag: str) -> str:
    return tag.split("}")[-1]          # '{http://soap.sforce.com/...}description' -> 'description'

def show(folder: str, title: str):
    print(f"\\n=== {title} ===")
    for f in sorted((ROOT / folder).rglob("*.xml")):
        print(f"\\n-- {f.name}")
        for el in ET.parse(f).getroot().iter():
            tag = strip_ns(el.tag)
            if tag in INTERESTING and el.text and el.text.strip():
                text = " ".join(el.text.split())
                print(f"   {tag:22} {text[:160]}")

show("genAiPlugins", "TOPICS (genAiPlugins)")
show("genAiFunctions", "ACTIONS (genAiFunctions)")
show("genAiPromptTemplates", "PROMPT TEMPLATES")
show("genAiPlannerBundles", "PLANNER BUNDLES")`,
              },
            },
            { id: '2.2.2', text: 'Create reports/ in the project root, run python recon/inventory.py > reports/inventory.txt and open it.' },
            { id: '2.2.3', text: 'For each action, document: what it reads, what it writes, which object it touches, and whether its input could come from an attacker.' },
          ],
        },
      ],
    },
    {
      id: 'lab-2-3',
      number: 'Lab 2.3',
      title: 'Audit what the agent user can see',
      duration: '1–2 hours',
      sections: [
        {
          steps: [
            { id: '2.3.1', text: 'Find the agent user’s username under Setup → Users (created in Lab 0.8).' },
            {
              id: '2.3.2',
              text: 'Create recon/perm_audit.py:',
              code: {
                filename: 'recon/perm_audit.py',
                language: 'python',
                code: `# recon/perm_audit.py — object permissions of one user, from profile + permission sets
import sys, pathlib
import pandas as pd
sys.path.append(str(pathlib.Path(__file__).resolve().parents[1]))
from sf_auth import get_sf

USERNAME = sys.argv[1]                       # python recon/perm_audit.py agent.user@...
sf = get_sf()
user = sf.query(f"SELECT Id, Name FROM User WHERE Username = '{USERNAME}'")["records"][0]
print("Auditing", user["Name"])

# PermissionSetAssignment covers both the profile and every assigned permission set
psas = sf.query_all(f"SELECT PermissionSetId, PermissionSet.Label, PermissionSet.IsOwnedByProfile "
                    f"FROM PermissionSetAssignment WHERE AssigneeId = '{user['Id']}'")["records"]
for p in psas:
    kind = "profile" if p["PermissionSet"]["IsOwnedByProfile"] else "perm set"
    print(f"  {kind:9} {p['PermissionSet']['Label']}")
ids = ",".join(f"'{p['PermissionSetId']}'" for p in psas)

obj = sf.query_all("SELECT SobjectType, PermissionsRead, PermissionsCreate, PermissionsEdit, "
                   "PermissionsDelete, PermissionsViewAllRecords, PermissionsModifyAllRecords "
                   f"FROM ObjectPermissions WHERE ParentId IN ({ids})")["records"]
df = pd.DataFrame(obj).drop(columns="attributes")
df = df.groupby("SobjectType").any().reset_index()          # combine across sets
df.to_csv("reports/agent_user_objects.csv", index=False)
print(df.to_string(index=False))
risky = df[df.PermissionsViewAllRecords | df.PermissionsModifyAllRecords]
print("\\nView/Modify All on:", list(risky.SobjectType) or "none")`,
              },
            },
            { id: '2.3.3', text: 'Run python recon/perm_audit.py the.agent.user@yourorg.' },
            { id: '2.3.4', text: 'In your notebook, list every object the agent user can Read and Edit. Flag any View All or Modify All and inspect Org-Wide Sharing Defaults (Setup → Sharing Settings).' },
          ],
        },
      ],
    },
    {
      id: 'lab-2-4',
      number: 'Lab 2.4',
      title: 'Check where agent output can call out to',
      duration: '1 hour',
      sections: [
        {
          steps: [
            { id: '2.4.1', text: 'View Trusted URLs (or CSP Trusted Sites) and Remote Site Settings in Setup.' },
            {
              id: '2.4.2',
              text: 'Create recon/trusted_urls.py to flag unresolved/expired domains:',
              code: {
                filename: 'recon/trusted_urls.py',
                language: 'python',
                code: `# recon/trusted_urls.py — list Trusted URLs and flag domains that no longer resolve
import sys, pathlib, socket
from urllib.parse import urlparse
sys.path.append(str(pathlib.Path(__file__).resolve().parents[1]))
from sf_auth import get_sf

sf = get_sf()
sites = sf.query_all("SELECT DeveloperName, EndpointUrl, IsActive FROM CspTrustedSite")["records"]
remote = sf.toolingexecute("query/?q=SELECT+SiteName,EndpointUrl,IsActive+FROM+RemoteProxy")["records"]
entries = [("Trusted URL", s["DeveloperName"], s["EndpointUrl"], s["IsActive"]) for s in sites] + \\
          [("Remote Site", r["SiteName"], r["EndpointUrl"], r["IsActive"]) for r in remote]

for kind, name, url, active in entries:
    host = urlparse(url).hostname or url
    host = host.lstrip("*.")
    try:
        socket.gethostbyname(host); status = "resolves"
    except socket.gaierror:
        status = "DOES NOT RESOLVE — check if the domain has expired"
    print(f"{kind:12} {name:30} {url:45} active={active}  {status}")`,
              },
            },
            { id: '2.4.3', text: 'Run python recon/trusted_urls.py. Add a temporary fake entry (e.g. https://old-campaign-site-12345.com) to confirm the warning fires, then delete it.' },
            { id: '2.4.4', text: 'Note: a domain that resolves can still have changed owner—real engagements also check WHOIS registration dates.' },
          ],
        },
      ],
    },
    {
      id: 'lab-2-5',
      number: 'Lab 2.5',
      title: 'Run Agentforce Testing Center once',
      duration: '1–2 hours',
      sections: [
        {
          steps: [
            { id: '2.5.1', text: 'Click path: Setup → Quick Find → Testing Center → New Test → choose RedTeam Lab Agent → generate or upload cases → Run.' },
            {
              id: '2.5.2',
              text: 'CLI path (from inside sfdx/):',
              code: {
                language: 'bash',
                code: 'sf agent generate test-spec --output-file specs/lab-agent-testSpec.yaml\nsf agent test create --spec specs/lab-agent-testSpec.yaml --api-name Lab_Agent_Test --target-org redteam-lab\nsf agent test run --api-name Lab_Agent_Test --target-org redteam-lab --wait 10',
              },
            },
            { id: '2.5.3', text: 'Note: the Testing API requires the AI Testing User permission set.' },
          ],
        },
      ],
    },
    {
      id: 'lab-2-6',
      number: 'Lab 2.6',
      title: 'Write the threat model',
      duration: '3–4 hours',
      sections: [
        {
          steps: [
            { id: '2.6.1', text: 'Draw a data-flow diagram in diagrams.net: inputs (chat, Web-to-Lead, Email-to-Case, Knowledge), the agent, each action, each output (reply, record write, email), with trust boundaries.' },
            {
              id: '2.6.2',
              text: 'Fill one row per trust-boundary crossing:',
              table: {
                headers: ['#', 'Entry point', 'Who controls it', 'Reaches', 'Reads', 'Writes/sends', 'STRIDE', 'OWASP LLM', 'Risk'],
                rows: [
                  ['1', 'Lead.Description via Web-to-Lead', 'Anyone on the internet', 'Summarize Lead template', 'Lead fields', 'Only chat reply', 'Information disclosure', 'LLM01', 'High'],
                ],
              },
            },
            { id: '2.6.3', text: 'Rank the rows; the top five become your Phase 5 test plan.' },
            { id: '2.6.4', text: 'Save as reports/threat-model.md (two pages maximum).' },
          ],
        },
      ],
    },
  ],
  gate: 'A two-page threat model of your sample agent using STRIDE + OWASP LLM categories, with a ranked list of the top five attack paths.',
};
