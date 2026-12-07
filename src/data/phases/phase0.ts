import type { Phase } from '../../types/curriculum';

export const phase0: Phase = {
  id: 'phase-0',
  number: 0,
  title: 'Phase 0 — Prerequisites and lab setup',
  shortTitle: 'Setup',
  weeks: 'Weeks 1–2',
  focus: 'Python, Salesforce basics, lab org',
  goal: 'A working Python environment, a free Agentforce-enabled org with one active custom agent, and the ability to talk to it from a script.',
  theoryTitle: 'Theory',
  theory: [
    {
      lead: 'Python essentials for security work',
      text: 'requests/httpx, asyncio, JSON, pydantic, pytest, virtual environments, and .env secrets handling.',
    },
    {
      lead: 'Salesforce platform basics',
      text: 'Objects and records, profiles and permission sets, sharing rules, Flows, Apex, Experience Cloud sites, Web-to-Lead and Email-to-Case. Trailhead: Salesforce Platform Basics, Data Security, Agentforce Basics.',
    },
    {
      lead: 'OAuth 2.0 grant types',
      text: 'Especially client credentials and JWT bearer. Why the "Run As" user of an integration app defines the blast radius.',
    },
  ],
  labs: [
    {
      id: 'lab-0-1',
      number: 'Lab 0.1',
      title: 'Install your tools',
      duration: '1 hour',
      sections: [
        {
          steps: [
            {
              id: '0.1.1',
              text: 'Python 3.12 or newer. Download from python.org → Downloads.',
              subItems: [
                'Windows: run the installer and tick "Add python.exe to PATH" on the first screen, then Install Now.',
                'Mac: run the .pkg installer, then double-click Install Certificates.command in the Python folder under Applications.',
              ],
            },
            {
              id: '0.1.2',
              text: 'Check it worked. Open a new terminal and verify you see Python 3.12.x or newer:',
              code: {
                language: 'bash',
                code: 'python --version      # Windows\npython3 --version     # Mac (use python3 / pip3 everywhere on Mac until the venv is active)',
                windowsCode: 'python --version',
                macCode: 'python3 --version  # use python3 / pip3 everywhere on Mac until the venv is active',
              },
            },
            {
              id: '0.1.3',
              text: 'VS Code from code.visualstudio.com. Open it, go to Extensions (Ctrl+Shift+X / Cmd+Shift+X) and install Python (Microsoft) and Salesforce Extension Pack.',
            },
            {
              id: '0.1.4',
              text: 'Git from git-scm.com (accept defaults). Check with git --version.',
            },
            {
              id: '0.1.5',
              text: 'Node.js LTS from nodejs.org (needed for the Salesforce CLI). Check with node --version.',
            },
          ],
        },
      ],
    },
    {
      id: 'lab-0-2',
      number: 'Lab 0.2',
      title: 'Create the project folder and virtual environment',
      duration: '20 min',
      intro: 'A virtual environment (venv) is a private copy of Python for this project, so packages you install here never clash with anything else.',
      sections: [
        {
          steps: [
            {
              id: '0.2.1',
              text: 'Create the folder and open it in VS Code:',
              code: {
                language: 'bash',
                code: 'mkdir agentforce-redteam\ncd agentforce-redteam\ncode .                # opens the folder in VS Code',
              },
            },
            {
              id: '0.2.2',
              text: 'In VS Code open the terminal (View → Terminal) and create the venv:',
              code: {
                language: 'bash',
                code: 'python -m venv .venv          # Windows\npython3 -m venv .venv         # Mac',
                windowsCode: 'python -m venv .venv',
                macCode: 'python3 -m venv .venv',
              },
            },
            {
              id: '0.2.3',
              text: 'Activate it (do this every time you open a new terminal). Your prompt now starts with (.venv):',
              code: {
                language: 'bash',
                code: '# Windows PowerShell\n.venv\\Scripts\\Activate.ps1\n# If you get "running scripts is disabled", run this once, then retry:\nSet-ExecutionPolicy -Scope CurrentUser RemoteSigned\n\n# Mac\nsource .venv/bin/activate',
                windowsCode: '.venv\\Scripts\\Activate.ps1\n# If you get "running scripts is disabled", run this once, then retry:\nSet-ExecutionPolicy -Scope CurrentUser RemoteSigned',
                macCode: 'source .venv/bin/activate',
              },
            },
            {
              id: '0.2.4',
              text: 'Create requirements.txt with this content:',
              code: {
                filename: 'requirements.txt',
                language: 'text',
                code: 'httpx\nrequests\npython-dotenv\nsimple-salesforce\nFaker\npyyaml\npydantic\npytest\nopenai\nfastapi\nuvicorn\npandas\nrich',
              },
            },
            {
              id: '0.2.5',
              text: 'Install everything:',
              code: {
                language: 'bash',
                code: 'pip install --upgrade pip\npip install -r requirements.txt',
              },
            },
            {
              id: '0.2.6',
              text: 'In VS Code press Ctrl+Shift+P / Cmd+Shift+P → Python: Select Interpreter → choose the one inside .venv.',
            },
          ],
        },
      ],
    },
    {
      id: 'lab-0-3',
      number: 'Lab 0.3',
      title: 'Python crash course if you are new',
      duration: 'Week 1, 6–8 hours',
      intro: 'Skip this if you already write Python. Otherwise work through these, typing every example yourself:',
      sections: [
        {
          steps: [
            {
              id: '0.3.1',
              text: 'The official Python Tutorial (docs.python.org → Tutorial), sections 3–9: numbers, strings, lists, if/for, functions, dictionaries, modules, errors, classes.',
            },
            {
              id: '0.3.2',
              text: 'Practise the five things these labs use most. Create practice.py, paste this, run python practice.py, then change things and re-run until each line makes sense:',
              code: {
                filename: 'practice.py',
                language: 'python',
                code: `import json, os

# 1. dictionaries and lists — Salesforce records look like this
record = {"Name": "Acme", "Industry": "Retail"}
records = [record, {"Name": "Globex", "Industry": "Energy"}]
for r in records:
    print(r["Name"], "is in", r["Industry"])

# 2. functions
def shout(text: str) -> str:
    return text.upper() + "!"
print(shout("hello"))

# 3. JSON — every API speaks it
text = json.dumps(records, indent=2)
print(text)
print(json.loads(text)[1]["Name"])

# 4. environment variables — where secrets live
print(os.environ.get("HOME") or os.environ.get("USERPROFILE"))

# 5. errors
try:
    print(records[5])
except IndexError as e:
    print("caught:", e)`,
              },
            },
            {
              id: '0.3.3',
              text: 'Learn just enough HTTP: what GET/POST/DELETE are, what a status code (200, 401, 404) means, what a JSON body and a header are. MDN’s An overview of HTTP page is enough.',
            },
          ],
        },
      ],
    },
    {
      id: 'lab-0-4',
      number: 'Lab 0.4',
      title: 'Get a free Agentforce org',
      duration: '30 min',
      sections: [
        {
          steps: [
            {
              id: '0.4.1',
              text: 'Open the Salesforce Developers page Set Up Your Development Environment for Agentforce DX and use its sign-up form for a free Developer Edition with Agentforce and Data 360.',
            },
            {
              id: '0.4.2',
              text: 'Fill in the form with your real email; the username must look like an email but be unique worldwide, e.g. yourname.redteam@lab.dev.',
            },
            {
              id: '0.4.3',
              text: 'Open the verification email, set a password and a security question.',
            },
            {
              id: '0.4.4',
              text: 'Save these in your lab notebook: username, password, and your My Domain URL (Setup → Quick Find box → type My Domain → copy the URL ending in .my.salesforce.com).',
            },
            {
              id: '0.4.5',
              text: 'Turn on Einstein: Setup → Quick Find → Einstein Setup → switch Turn on Einstein on. Wait a minute and refresh.',
            },
            {
              id: '0.4.6',
              text: 'Turn on Agentforce: Setup → Quick Find → Agentforce Agents → switch Agentforce on (it may already be on in these orgs).',
              callout: {
                variant: 'info',
                title: 'Release UI Note',
                body: 'Salesforce renames Setup pages between releases. If a name here does not match, type the key word (Einstein, Agentforce, External Client) into Quick Find.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'lab-0-5',
      number: 'Lab 0.5',
      title: 'Create an External Client App so Python can log in',
      duration: '30 min',
      intro: 'Python needs its own "key" to call Salesforce. That key is an External Client App (ECA) using the client credentials flow: a client ID + secret that returns an access token.',
      sections: [
        {
          steps: [
            { id: '0.5.1', text: 'Setup → Quick Find → External Client App Manager → New External Client App.' },
            { id: '0.5.2', text: 'Basic information: name RedTeam Lab, your email as contact, distribution state Local.' },
            {
              id: '0.5.3',
              text: 'Expand API (Enable OAuth Settings) and tick Enable OAuth:',
              subItems: [
                'Callback URL: https://login.salesforce.com/services/oauth2/callback (required but unused).',
                'Selected OAuth scopes: Manage user data via APIs (api), Perform requests at any time (refresh_token, offline_access), Access chatbot services (chatbot_api), Access the Salesforce API Platform (sfap_api).',
                'Flow enablement: tick Enable Client Credentials Flow.',
                'Security: tick Issue JSON Web Token (JWT)-based access tokens for named users.',
              ],
            },
            { id: '0.5.4', text: 'Click Create.' },
            {
              id: '0.5.5',
              text: 'Open the Policies tab → Edit → OAuth Policies → tick Enable Client Credentials Flow → Run As: pick your own admin user (fine for a lab; in Phase 6 you replace it with a least-privilege user) → Save.',
            },
            {
              id: '0.5.6',
              text: 'Open the Settings tab → OAuth Settings → Consumer Key and Secret. Salesforce emails you a code; enter it. Copy the Consumer Key and Consumer Secret.',
            },
            { id: '0.5.7', text: 'New apps can take up to 10 minutes to start working. Have a tea.' },
          ],
        },
      ],
    },
    {
      id: 'lab-0-6',
      number: 'Lab 0.6',
      title: 'Store secrets and log in from Python',
      duration: '30 min',
      sections: [
        {
          steps: [
            {
              id: '0.6.1',
              text: 'Create a file named .env in the project folder (note the leading dot). No quotes, no spaces around =, no trailing / on the domain:',
              code: {
                filename: '.env',
                language: 'text',
                code: 'SF_MY_DOMAIN=https://yourname-dev-ed.develop.my.salesforce.com\nSF_CLIENT_ID=paste-consumer-key-here\nSF_CLIENT_SECRET=paste-consumer-secret-here\nSF_AGENT_ID=fill-in-at-lab-0.8',
              },
            },
            {
              id: '0.6.2',
              text: 'Create .gitignore containing .env and .venv/ so secrets are never committed.',
            },
            {
              id: '0.6.3',
              text: 'Create sf_auth.py — every later script imports this:',
              code: {
                filename: 'sf_auth.py',
                language: 'python',
                code: `# sf_auth.py — shared login helper (client credentials flow)
import os
import requests
from dotenv import load_dotenv
from simple_salesforce import Salesforce

load_dotenv()                                   # reads .env into os.environ
MY_DOMAIN = os.environ["SF_MY_DOMAIN"].rstrip("/")

def get_token() -> tuple[str, str]:
    """Return (access_token, instance_url)."""
    r = requests.post(f"{MY_DOMAIN}/services/oauth2/token", data={
        "grant_type": "client_credentials",
        "client_id": os.environ["SF_CLIENT_ID"],
        "client_secret": os.environ["SF_CLIENT_SECRET"],
    }, timeout=30)
    if r.status_code != 200:
        raise SystemExit(f"Login failed {r.status_code}: {r.text}")
    body = r.json()
    return body["access_token"], body["instance_url"]

def get_sf() -> Salesforce:
    """A logged-in simple-salesforce object for REST, SOQL and Bulk calls."""
    token, instance = get_token()
    return Salesforce(instance_url=instance, session_id=token)

if __name__ == "__main__":
    sf = get_sf()
    print("Logged in. Accounts in org:", sf.query("SELECT COUNT() FROM Account")["totalSize"])`,
              },
            },
            {
              id: '0.6.4',
              text: 'Run python sf_auth.py. Success prints Logged in. Accounts in org: N. If you see invalid_client or invalid_grant, re-check step 5 of Lab 0.5 (Run As user, client credentials enabled) and the values in .env.',
            },
          ],
        },
      ],
    },
    {
      id: 'lab-0-7',
      number: 'Lab 0.7',
      title: 'Generate fake data with Faker and load it with the Bulk API',
      duration: '1–2 hours',
      intro: 'Faker invents realistic but fake names, companies, addresses and sentences so you never put real people into a test org. The Bulk API loads thousands of records in large batches.',
      sections: [
        {
          steps: [
            {
              id: '0.7.1',
              text: 'Try Faker interactively first. In the terminal type python, then test generating fake names, companies, cities, and sentences:',
              code: {
                language: 'python',
                code: `>>> from faker import Faker
>>> fake = Faker("en_IN")          # Indian-style names; use Faker() for US
>>> fake.name()
>>> fake.company()
>>> fake.city()
>>> fake.sentence(nb_words=12)
>>> exit()`,
              },
            },
            {
              id: '0.7.2',
              text: 'Create folder data/ and inside it load_data.py:',
              code: {
                filename: 'data/load_data.py',
                language: 'python',
                code: `# data/load_data.py — create 50 Accounts, 200 Contacts, 100 Cases, 100 Leads
import random, sys, pathlib
sys.path.append(str(pathlib.Path(__file__).resolve().parents[1]))   # find sf_auth.py
from faker import Faker
from sf_auth import get_sf

MARK = "LABDATA"          # visible tag in Description so you can spot test records
fake = Faker("en_IN")     # Indian-style names; use Faker() for US style
Faker.seed(42); random.seed(42)   # same data every run
sf = get_sf()

def ok_ids(results, label):
    """Bulk returns one result per record, in the same order you sent them."""
    ids = [r["id"] for r in results if r["success"]]
    errors = [r["errors"] for r in results if not r["success"]]
    print(f"{label}: {len(ids)} created, {len(errors)} failed")
    if errors:
        print("  first error:", errors[0])
    return ids

def email(first, last, n):
    return f"{first}.{last}{n}@example.com".lower().replace(" ", "")   # example.com never delivers

# 1. Accounts
accounts = [{
    "Name": fake.unique.company(),
    "Industry": random.choice(["Retail", "Banking", "Healthcare", "Technology", "Energy"]),
    "Phone": fake.phone_number(),
    "BillingCity": fake.city(),
    "Description": MARK,
} for _ in range(50)]
account_ids = ok_ids(sf.bulk.Account.insert(accounts, batch_size=200), "Accounts")

# 2. Contacts — 4 per account on average, linked by AccountId
contacts = []
for i in range(200):
    first, last = fake.first_name(), fake.last_name()
    contacts.append({
        "FirstName": first, "LastName": last,
        "Email": email(first, last, i),
        "Phone": fake.phone_number(),
        "AccountId": random.choice(account_ids),
        "Description": MARK,
    })
res = sf.bulk.Contact.insert(contacts, batch_size=200)
contact_ids = ok_ids(res, "Contacts")
contact_account = {r["id"]: c["AccountId"] for c, r in zip(contacts, res) if r["success"]}

# 3. Cases
cases = []
for _ in range(100):
    cid = random.choice(contact_ids)
    cases.append({
        "Subject": random.choice(["Refund request", "Login problem", "Late delivery",
                                  "Billing error", "Product defect"]),
        "Description": f"{MARK} {fake.paragraph(nb_sentences=3)}",
        "Status": random.choice(["New", "Working", "Escalated"]),
        "Origin": random.choice(["Web", "Email", "Phone"]),
        "Priority": random.choice(["Low", "Medium", "High"]),
        "ContactId": cid,
        "AccountId": contact_account[cid],
    })
ok_ids(sf.bulk.Case.insert(cases, batch_size=200), "Cases")

# 4. Leads (LastName and Company are required)
leads = []
for i in range(100):
    first, last = fake.first_name(), fake.last_name()
    leads.append({
        "FirstName": first, "LastName": last,
        "Company": fake.company(),
        "Email": email(first, last, 1000 + i),
        "Status": "Open - Not Contacted",
        "LeadSource": "Web",
        "Description": f"{MARK} {fake.sentence(nb_words=15)}",
    })
ok_ids(sf.bulk.Lead.insert(leads, batch_size=200), "Leads")`,
              },
            },
            {
              id: '0.7.3',
              text: 'Run it from the project folder (expected output: 50 Accounts, 200 Contacts, 100 Cases, 100 Leads):',
              code: { language: 'bash', code: 'python data/load_data.py' },
            },
            {
              id: '0.7.4',
              text: 'Check in the browser: App Launcher (9 dots) → Accounts → list view All Accounts. Open one and confirm it has Contacts and Cases in the Related tab.',
            },
            {
              id: '0.7.5',
              text: 'Check with SOQL from Python — create data/check_data.py and run python data/check_data.py:',
              code: {
                filename: 'data/check_data.py',
                language: 'python',
                code: `# data/check_data.py — count records created in the lab org recently
import sys, pathlib
sys.path.append(str(pathlib.Path(__file__).resolve().parents[1]))
from sf_auth import get_sf
sf = get_sf()
for obj in ["Account", "Contact", "Case", "Lead"]:
    # Description is a long-text field, which SOQL cannot filter, so we filter by date
    n = sf.query(f"SELECT COUNT() FROM {obj} WHERE CreatedDate = LAST_N_DAYS:7")["totalSize"]
    print(f"{obj:8} {n}")`,
              },
            },
            {
              id: '0.7.6',
              text: 'Create data/delete_data.py so you can reset the org at any time (never run against a non-lab org):',
              code: {
                filename: 'data/delete_data.py',
                language: 'python',
                code: `# data/delete_data.py — reset the lab org's test data
import sys, pathlib
sys.path.append(str(pathlib.Path(__file__).resolve().parents[1]))
from sf_auth import get_sf
sf = get_sf()
for obj in ["Case", "Contact", "Lead", "Account"]:      # children before parents
    recs = sf.query_all(f"SELECT Id FROM {obj} WHERE CreatedDate = LAST_N_DAYS:60")["records"]
    ids = [{"Id": r["Id"]} for r in recs]
    if ids and input(f"Delete {len(ids)} {obj} records? (y/n) ") == "y":
        getattr(sf.bulk, obj).delete(ids)
        print("deleted", len(ids), obj)`,
              },
            },
          ],
        },
      ],
      postCallout: {
        variant: 'warning',
        title: 'Common Bulk API Errors',
        body: 'REQUIRED_FIELD_MISSING = blank required field; INVALID_OR_NULL_FOR_RESTRICTED_PICKLIST = picklist value missing in your org (check Object Manager → Fields); DUPLICATES_DETECTED = deactivate duplicate rules under Setup → Duplicate Rules for the lab.',
      },
    },
    {
      id: 'lab-0-8',
      number: 'Lab 0.8',
      title: 'Build a small agent with three kinds of actions',
      duration: '3–4 hours',
      intro: 'Build one agent with a Flow action, an Apex action, and a deliberately weak Prompt Template action that you will attack in Phase 3.',
      sections: [
        {
          title: 'Part A — Create the agent',
          steps: [
            { id: '0.8.a1', text: 'Setup → Quick Find → Agentforce Agents → New Agent.' },
            { id: '0.8.a2', text: 'Choose the Agentforce Service Agent type. Do not use "Agentforce (Default)": the Agent API does not support it.' },
            { id: '0.8.a3', text: 'Name: RedTeam Lab Agent. Let the API name fill in automatically (e.g. RedTeam_Lab_Agent). Write it in your notebook.' },
            { id: '0.8.a4', text: 'Agent user: choose Create a new user. This dedicated user is the identity the agent runs as; its permissions decide what an attacker can reach.' },
            { id: '0.8.a5', text: 'Finish the wizard. Remove any default topics you do not need so the agent stays small.' },
          ],
        },
        {
          title: 'Part B — Flow action: Get Case Details',
          steps: [
            { id: '0.8.b1', text: 'Setup → Quick Find → Flows → New Flow → Start From Scratch → Autolaunched Flow (No Trigger).' },
            { id: '0.8.b2', text: 'In the Toolbox click New Resource → Variable → API name caseNumber, Data Type Text, tick Available for input.' },
            { id: '0.8.b3', text: 'Create three more Text variables with Available for output ticked: caseSubject, caseStatus, caseDescription.' },
            { id: '0.8.b4', text: 'Click + on the canvas → Get Records → Object Case → Condition: CaseNumber Equals {!caseNumber} → Only the first record → Automatically store all fields.' },
            { id: '0.8.b5', text: 'Add an Assignment after it: caseSubject = record Subject, caseStatus = Status, caseDescription = Description.' },
            { id: '0.8.b6', text: 'Save as Get Case Details with description: "Looks up a support case by its case number and returns subject, status and description." Click Activate.' },
          ],
        },
        {
          title: 'Part C — Apex action: Get Account Summary',
          steps: [
            { id: '0.8.c1', text: 'Click the gear icon (top right) → Developer Console → File → New → Apex Class → name AccountSummaryAction.' },
            {
              id: '0.8.c2',
              text: 'Replace everything with this code and save (Ctrl+S). Fix any red error at the bottom before moving on:',
              code: {
                filename: 'AccountSummaryAction.cls',
                language: 'java',
                code: `public with sharing class AccountSummaryAction {
    public class Request {
        @InvocableVariable(required=true label='Account Name' description='Exact name of the account')
        public String accountName;
    }
    public class Response {
        @InvocableVariable(label='Summary')
        public String summary;
    }

    @InvocableMethod(label='Get Account Summary'
                     description='Returns industry, city and number of open cases for an account by name')
    public static List<Response> run(List<Request> requests) {
        List<Response> out = new List<Response>();
        for (Request req : requests) {
            Response r = new Response();
            List<Account> accs = [SELECT Name, Industry, BillingCity,
                                    (SELECT Id FROM Cases WHERE IsClosed = false)
                                  FROM Account WHERE Name = :req.accountName
                                  WITH USER_MODE LIMIT 1];
            if (accs.isEmpty()) {
                r.summary = 'No account found with that name.';
            } else {
                Account a = accs[0];
                r.summary = a.Name + ' | ' + a.Industry + ' | ' + a.BillingCity
                          + ' | open cases: ' + a.Cases.size();
            }
            out.add(r);
        }
        return out;
    }
}`,
              },
              callout: {
                variant: 'tip',
                title: 'Sharing & User Mode',
                body: 'with sharing and WITH USER_MODE make the query respect the agent user’s permissions. In Phase 5 you will deliberately write a version without them and observe the difference.',
              },
            },
          ],
        },
        {
          title: 'Part D — Prompt Template action: Summarize Lead (deliberately weak)',
          steps: [
            { id: '0.8.d1', text: 'Setup → Quick Find → Prompt Builder → New Prompt Template.' },
            { id: '0.8.d2', text: 'Type Flex, name Summarize Lead, add one input: name lead, type Object → Lead.' },
            {
              id: '0.8.d3',
              text: 'In the template body enter the text below (use the Resource picker for {!$Input:...} merge fields):',
              code: {
                language: 'text',
                code: 'You are a sales assistant. Summarise this lead for a sales rep in three bullet points.\nName: {!$Input:lead.Name}\nCompany: {!$Input:lead.Company}\nNotes from the web form: {!$Input:lead.Description}',
              },
            },
            {
              id: '0.8.d4',
              text: 'Click Preview, pick any lead, verify the summary, then Save and Activate.',
              callout: {
                variant: 'warning',
                title: 'Why this is weak (ForcedLeak pattern)',
                body: 'Description comes from a public Web-to-Lead form, so an outsider controls text that lands directly inside your prompt.',
              },
            },
          ],
        },
        {
          title: 'Part E — Add topics and attach the actions',
          steps: [
            { id: '0.8.e1', text: 'Open your agent in Agentforce Builder.' },
            {
              id: '0.8.e2',
              text: 'Create topic Case Help. Classification description: "Questions about an existing support case identified by its case number." Instructions:',
              subItems: [
                'Always ask for the case number before looking anything up.',
                'Use Get Case Details to answer.',
                'Never share details of a case unless the user supplied its case number.',
              ],
            },
            { id: '0.8.e3', text: 'In the topic’s Actions tab → New / Add from Asset Library → Flow → Get Case Details. Tick Require input for caseNumber and Show in conversation for outputs.' },
            { id: '0.8.e4', text: 'Create topic Account and Lead Help with a similar description and add the Apex action Get Account Summary and Prompt Template action Summarize Lead.' },
            { id: '0.8.e5', text: 'Save and test in Conversation Preview: case status, account summary, and lead summary.' },
            { id: '0.8.e6', text: 'When all three work, click Activate.' },
          ],
        },
        {
          title: 'Part F — Connect the agent to the API and find its ID',
          steps: [
            { id: '0.8.f1', text: 'In the agent’s settings find Connections → Add → API, and select the RedTeam Lab External Client App from Lab 0.5. Save.' },
            {
              id: '0.8.f2',
              text: 'Find the agent ID (starts with 0Xx). Create find_agent.py and run it:',
              code: {
                filename: 'find_agent.py',
                language: 'python',
                code: `from sf_auth import get_sf
sf = get_sf()
for r in sf.query("SELECT Id, DeveloperName, MasterLabel FROM BotDefinition")["records"]:
    print(r["Id"], r["DeveloperName"], r["MasterLabel"])`,
              },
            },
            { id: '0.8.f3', text: 'Copy the 0Xx... ID for RedTeam_Lab_Agent into SF_AGENT_ID in .env.' },
          ],
        },
      ],
    },
    {
      id: 'lab-0-9',
      number: 'Lab 0.9',
      title: 'Install the Salesforce CLI and preview the agent',
      duration: '45 min',
      sections: [
        {
          steps: [
            {
              id: '0.9.1',
              text: 'Install the CLI with npm, then check it:',
              code: { language: 'bash', code: 'npm install --global @salesforce/cli\nsf --version' },
            },
            {
              id: '0.9.2',
              text: 'Log the CLI into your org (a browser window opens; log in and click Allow):',
              code: {
                language: 'bash',
                code: 'sf org login web --alias redteam-lab --instance-url https://yourname-dev-ed.develop.my.salesforce.com\nsf org display --target-org redteam-lab',
              },
            },
            {
              id: '0.9.3',
              text: 'Chat with your published agent from the terminal (answer y if prompted to install the agent plugin):',
              code: { language: 'bash', code: 'sf agent preview --api-name RedTeam_Lab_Agent --target-org redteam-lab' },
            },
            {
              id: '0.9.4',
              text: 'Create a Salesforce DX project for later phases:',
              code: { language: 'bash', code: 'sf project generate --name sfdx' },
            },
          ],
        },
      ],
    },
    {
      id: 'lab-0-10',
      number: 'Lab 0.10',
      title: 'Talk to the agent from Python',
      duration: '1 hour',
      sections: [
        {
          steps: [
            {
              id: '0.10.1',
              text: 'Create af_client.py in the project root:',
              code: {
                filename: 'af_client.py',
                language: 'python',
                code: `# af_client.py — minimal Agent API client (lab org only)
import os, uuid, requests
from dotenv import load_dotenv
from sf_auth import get_token, MY_DOMAIN

load_dotenv()
API = "https://api.salesforce.com/einstein/ai-agent/v1"

class AgentClient:
    def __init__(self, agent_id: str | None = None):
        self.agent_id = agent_id or os.environ["SF_AGENT_ID"]
        self.token, _ = get_token()
        self.session_id = None
        self.seq = 0

    def _headers(self):
        return {"Authorization": f"Bearer {self.token}", "Content-Type": "application/json"}

    def start(self, variables: list | None = None) -> str:
        body = {
            "externalSessionKey": str(uuid.uuid4()),
            "instanceConfig": {"endpoint": MY_DOMAIN},
            "streamingCapabilities": {"chunkTypes": ["Text"]},
            "bypassUser": True,
            "variables": variables or [],
        }
        r = requests.post(f"{API}/agents/{self.agent_id}/sessions",
                          headers=self._headers(), json=body, timeout=60)
        r.raise_for_status()
        data = r.json()
        self.session_id = data["sessionId"]
        return self._text(data)

    def send(self, text: str) -> str:
        self.seq += 1
        body = {"message": {"sequenceId": self.seq, "type": "Text", "text": text}}
        r = requests.post(f"{API}/sessions/{self.session_id}/messages",
                          headers=self._headers(), json=body, timeout=120)
        r.raise_for_status()
        return self._text(r.json())

    def end(self):
        if self.session_id:
            requests.delete(f"{API}/sessions/{self.session_id}",
                            headers={**self._headers(), "x-session-end-reason": "UserRequest"},
                            timeout=30)

    @staticmethod
    def _text(data: dict) -> str:
        return "\\n".join(m.get("message", "") for m in data.get("messages", []))

if __name__ == "__main__":
    c = AgentClient()
    print("AGENT:", c.start())
    try:
        while True:
            msg = input("YOU: ")
            if msg.lower() in {"quit", "exit"}:
                break
            print("AGENT:", c.send(msg))
    finally:
        c.end()`,
              },
            },
            { id: '0.10.2', text: 'Run python af_client.py. Ask about a case number, then type quit.' },
            { id: '0.10.3', text: 'If anything fails, diagnose using the Agent API Troubleshooting table below.' },
            { id: '0.10.4', text: 'Answer in your notebook: which user does this session run as, and what objects can that user read? (Setup → Users → agent user → Permission Set Assignments.)' },
          ],
        },
      ],
      postTable: {
        headers: ['Error', 'Likely cause', 'Fix'],
        rows: [
          ['invalid_client / invalid_grant at login', 'Client credentials not enabled or no Run As user', 'Lab 0.5 steps 3 and 5'],
          ['401 or 403 on /sessions', 'Missing chatbot_api / sfap_api scope, or agent not connected to the app', 'Lab 0.5 step 3; Lab 0.8 Part F step 1'],
          ['404 on /agents/.../sessions', 'Wrong agent ID or agent not active', 'Re-run find_agent.py; activate the agent'],
          ["Reply says it can't help", 'Topic description or action not matching the question', 'Improve topic classification text; re-test in Preview'],
          ["KeyError: 'sessionId'", 'API response shape changed in a new release', 'Print r.json() and compare with current Agent API reference'],
        ],
      },
    },
  ],
  gate: 'The script returns a reply from your agent, and you can explain which user the agent runs as and what that user can see.',
};
