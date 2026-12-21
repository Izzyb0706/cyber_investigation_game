const cases = [

  /*CASE 1*/

  {
    /* Unique number used to identify this case. */
    id: 1,

    /* Name displayed on the game screen. */
    title: "The System Breach",

    /* Difficulty displayed to the player. */
    difficulty: "BEGINNER",

    /* Introduction explaining the investigation. */
    intro: "An unknown user accessed Northstar Analytics' internal server. Investigate the network, compare employee activity, examine the logs, and identify who was responsible.",

    /* The ID of the person responsible for the incident. */
    culprit: "keanu",

    /* Evidence that must be collected before making
    /* a successful accusation.*/
    requiredEvidence: [
      "Unknown device activity linked to account KEANU_IT",
      "Server log shows unusual access through KEANU_IT",
      "Badge records place Keanu inside the building",
      "Suspicious email may have exposed KEANU_IT credentials"
    ],

    /* List of employees who could be responsible. */
    /* Each suspect has an ID, name, job, account, and status. */
    suspects: [
      {id:"keanu",name:"Keanu Crocker",role:"IT Technician",account:"KEANU_IT",status:"Suspicious"},
      {id:"thomas",name:"Thomas Carpenter",role:"Operations Manager",account:"THOMAS_OPS",status:"Normal"},
      {id:"jackson",name:"Jackson Brink",role:"Security Officer",account:"JACKSON_SEC",status:"Normal"},
      {id:"sarah",name:"Sarah Miller",role:"HR Assistant",account:"SARAH_HR",status:"Normal"}
    ],

    /* Commands the player can enter into the terminal. */
    commands: {

      /* Scans the company network for connected devices. */
      "scan network": {
        text:"NETWORK SCAN\n\n10.0.0.10  MAIN SERVER       [ONLINE]\n10.0.0.21  WORKSTATION A     [ONLINE]\n10.0.0.32  WORKSTATION B     [ONLINE]\n10.0.0.77  UNKNOWN DEVICE    [FLAGGED]\n\nAn unknown device connected to the company network. Its owner has not been confirmed.",

        /* Evidence added to the evidence locker. */
        evidence:"Unknown device detected on company network",

        /* Points awarded for discovering this evidence. */
        points:10
      },

      /*Shows which devices are communicating.*/
      "show connections": {
        text:"ACTIVE CONNECTIONS\n\n10.0.0.21 -> 10.0.0.10  Normal employee access\n10.0.0.32 -> 10.0.0.10  Normal employee access\n10.0.0.77 -> 10.0.0.10  Unknown device\n\nThe unknown device accessed the main server.",

        evidence:"Unknown device communicated with main server",
        points:10
      },

      /*Traces the unknown device to find its associated account.*/
      "trace 10.0.0.77": {
        text:"DEVICE TRACE\n\nDevice: UNREGISTERED-LAPTOP\nAddress: 10.0.0.77\nAssociated account: KEANU_IT\nFirst seen: 21:43\nRisk: HIGH\n\nThe device was associated with Keanu's account. An account association does not prove who used the device.",

        evidence:"Unknown device activity linked to account KEANU_IT",
        points:15
      },

      /*Checks employee accounts for unusual login activity.*/
      "check accounts": {
        text:"ACCOUNT AUDIT\n\nKEANU_IT     Failed sign-ins: 12\nTHOMAS_OPS   Failed sign-ins: 0\nJACKSON_SEC  Failed sign-ins: 1\nSARAH_HR     Failed sign-ins: 0\n\nKEANU_IT has unusual sign-in activity. More evidence is needed.",

        evidence:"KEANU_IT shows repeated failed sign-ins",
        points:10
      },

      /*Displays server logs showing activity during the incident.*/
      "view logs": {
        text:"SERVER SECURITY LOG\n\n21:41 Failed sign-in KEANU_IT\n21:42 Failed sign-in KEANU_IT\n21:43 Successful sign-in KEANU_IT\n21:44 Unusual file access KEANU_IT\n21:47 Security alert generated\n\nThe account was used during the incident.",

        evidence:"Server log shows unusual access through KEANU_IT",
        points:15
      },

      /*Examines emails for possible phishing attempts.*/
      "inspect email": {
        text:"MAILBOX FORENSICS\n\nSubject: Urgent IT access review\nSender: support@northstar-help.example\nAttachment: access_review.html\nReceived by: KEANU_IT\n\nThe sender domain does not match the company's official domain. The attachment may have been used to steal credentials.",

        evidence:"Suspicious email may have exposed KEANU_IT credentials",
        points:15
      },

      /*Checks employee building entry records.*/
      "check badges": {
        text:"EMPLOYEE BADGE RECORDS\n\n21:30 Keanu Crocker - Main Entrance\n21:32 Thomas Carpenter - Main Entrance\n21:35 Jackson Brink - Security Office\n21:40 Sarah Miller - Main Entrance\n\nKeanu's badge was used inside the building during the incident. This supports presence but does not prove computer use.",

        evidence:"Badge records place Keanu inside the building",
        points:15
      },

      /*Examines firewall activity for suspicious connections.*/
      "check firewall": {
        text:"FIREWALL REPORT\n\nUnknown device attempted several connections.\nMost attempts were blocked.\nOne connection to the main server succeeded.\n\nThe firewall identifies the connection, not the person behind it.",

        evidence:"Firewall confirms successful unknown connection",
        points:10
      },

      /*Displays all commands available to the player.*/
      "help": {
        text:"AVAILABLE COMMANDS\n\nhelp\nscan network\nshow connections\ntrace 10.0.0.77\ncheck accounts\nview logs\ninspect email\ncheck badges\ncheck firewall\nshow evidence\nstatus\nclear"
      }
    }
  },


  /*CASE 2 */

  {
    id: 2,
    title: "The Phishing Trap",
    difficulty: "INTERMEDIATE",

    /*Explains the situation the player must investigate.*/
    intro: "Several employees received a convincing fake password-reset email. A restricted project folder was accessed from an unfamiliar external session. Determine which employee was responsible.",

    /*Correct suspect for this investigation.*/
    culprit: "thomas",

    /*Evidence required to successfully solve the case.*/
    requiredEvidence: [
      "External session used THOMAS_OPS",
      "THOMAS_OPS password reset followed suspicious email",
      "File server timeline links reset and restricted access",
      "Email header identifies the phishing sender"
    ],

    /* Employees involved in this investigation. */
    suspects: [
      {id:"keanu",name:"Keanu Crocker",role:"IT Technician",account:"KEANU_IT",status:"Normal"},
      {id:"thomas",name:"Thomas Carpenter",role:"Operations Manager",account:"THOMAS_OPS",status:"Suspicious"},
      {id:"jackson",name:"Jackson Brink",role:"Security Officer",account:"JACKSON_SEC",status:"Normal"},
      {id:"sarah",name:"Sarah Miller",role:"HR Assistant",account:"SARAH_HR",status:"Normal"},
      {id:"michael",name:"Michael Reed",role:"Project Analyst",account:"MICHAEL_PA",status:"Normal"}
    ],

    /* Available investigation commands. */
    commands: {

      /*Searches the network for unfamiliar sessions.*/
      "scan network": {
        text:"NETWORK SCAN\n\n10.2.0.10 FILE SERVER [ONLINE]\n10.2.0.25 HR WORKSTATION [ONLINE]\n10.2.0.41 OPS WORKSTATION [ONLINE]\n10.2.0.90 EXTERNAL SESSION [FLAGGED]\n\nAn unfamiliar external session was recorded.",

        evidence:"Unfamiliar external session discovered",
        points:10
      },

      /*Displays connections between employee devices and the server.*/
      "show connections": {
        text:"CONNECTION REVIEW\n\n10.2.0.25 -> FILE SERVER Normal access\n10.2.0.41 -> FILE SERVER Repeated restricted-folder access\n10.2.0.90 -> FILE SERVER External session\n\nThe operations workstation accessed the restricted folder repeatedly.",

        evidence:"Operations workstation accessed restricted folder",
        points:10
      },

      /*Traces the unfamiliar external session.*/
      "trace 10.2.0.90": {
        text:"SESSION TRACE\n\nSession: 10.2.0.90\nOrigin: Unknown external endpoint\nAccount: THOMAS_OPS\nTime: 08:16\nRisk: HIGH\n\nThe external session used Thomas's account. Account use alone does not establish the person controlling it.",

        evidence:"External session used THOMAS_OPS",
        points:15
      },

      /*Checks accounts for suspicious password changes.*/
      "check accounts": {
        text:"ACCOUNT AUDIT\n\nKEANU_IT Normal\nTHOMAS_OPS Password reset after suspicious email\nJACKSON_SEC Normal\nSARAH_HR Normal\nMICHAEL_PA Normal\n\nTHOMAS_OPS has an unusual password-reset event.",

        evidence:"THOMAS_OPS password reset followed suspicious email",
        points:15
      },

      /*Reviews file server activity and timestamps.*/
      "view logs": {
        text:"FILE SERVER LOG\n\n08:14 Password reset THOMAS_OPS\n08:16 New session THOMAS_OPS\n08:19 Restricted folder opened THOMAS_OPS\n08:21 Session ended\n08:24 Security alert generated\n\nThe timeline connects the password reset with restricted file access.",

        evidence:"File server timeline links reset and restricted access",
        points:15
      },

      /*Looks for fake emails sent to employees.*/
      "inspect email": {
        text:"EMAIL FORENSICS\n\nSubject: Your account will expire today\nSender: account-team@northstar-security.example\nRecipient: THOMAS_OPS\nLink: Review password\n\nThe sender domain is not the company's real domain.",

        evidence:"Fake password-reset email identified",
        points:10
      },

      /*Examines email headers to identify the suspicious sender.*/
      "check email headers": {
        text:"EMAIL HEADER ANALYSIS\n\nReply-To: northstar-support.example\nReturn-Path: unknown-mail.example\nAuthentication: FAILED\nSender verification: FAILED\n\nThe message did not pass sender authentication.",

        evidence:"Email header identifies the phishing sender",
        points:15
      },

      /*Checks which employees have permission to access folders.*/
      "check permissions": {
        text:"FOLDER PERMISSIONS\n\nTHOMAS_OPS: Restricted project access\nKEANU_IT: System maintenance only\nJACKSON_SEC: Security monitoring\nSARAH_HR: HR records only\nMICHAEL_PA: Read-only project access\n\nSeveral employees have different levels of access. Permission alone does not prove responsibility.",

        evidence:"Project folder permissions reviewed",
        points:10
      },

      /*Reviews building entry records for employees.*/
      "check badges": {
        text:"BADGE ACCESS REPORT\n\n08:00 Thomas Carpenter entered office\n08:05 Keanu Crocker entered office\n08:10 Jackson Brink entered security area\n08:15 Michael Reed entered office\n\nThomas was in the building during the incident.",

        evidence:"Thomas was present during the incident",
        points:10
      },

      /*Lists the commands available in this case.*/
      "help": {
        text:"AVAILABLE COMMANDS\n\nhelp\nscan network\nshow connections\ntrace 10.2.0.90\ncheck accounts\nview logs\ninspect email\ncheck email headers\ncheck permissions\ncheck badges\nshow evidence\nstatus\nclear"
      }
    }
  },


  /*CASE 3*/

  {
    id: 3,
    title: "The Insider Threat",
    difficulty: "ADVANCED",

    /* Explains the data theft investigation. */
    intro: "Confidential project files have appeared outside the company. The access came from an employee account during approved working hours. Investigate file exports, permissions, workstation activity, and transfer records.",

    /* Correct suspect for this investigation. */
    culprit: "jackson",

    /* Evidence required to solve the advanced case. */
    requiredEvidence: [
      "Repeated archive access associated with JACKSON_SEC",
      "JACKSON_SEC accessed files outside normal duties",
      "Audit trail links bulk export to JACKSON_SEC",
      "External transfer destination matches the security workstation",
      "Permission review shows unauthorized archive access"
    ],

    /* Employees who could be responsible. */
    suspects: [
      {id:"keanu",name:"Keanu Crocker",role:"IT Technician",account:"KEANU_IT",status:"Normal"},
      {id:"thomas",name:"Thomas Carpenter",role:"Operations Manager",account:"THOMAS_OPS",status:"Normal"},
      {id:"jackson",name:"Jackson Brink",role:"Security Officer",account:"JACKSON_SEC",status:"Suspicious"},
      {id:"sarah",name:"Sarah Miller",role:"HR Assistant",account:"SARAH_HR",status:"Normal"},
      {id:"michael",name:"Michael Reed",role:"Project Analyst",account:"MICHAEL_PA",status:"Normal"}
    ],

    /* Commands for investigating the insider threat. */
    commands: {

      /* Scans the internal network for connected devices. */
      "scan network": {
        text:"INTERNAL NETWORK SCAN\n\n10.3.0.10 PROJECT SERVER [ONLINE]\n10.3.0.18 IT WORKSTATION [ONLINE]\n10.3.0.29 OPS WORKSTATION [ONLINE]\n10.3.0.36 SECURITY DESK [ONLINE]\n\nNo unknown device found. This incident involves an authorized account.",

        evidence:"Incident involves authorized internal device",
        points:10
      },

      /* Reviews which workstations accessed the project server. */
      "show connections": {
        text:"CONNECTION SUMMARY\n\n10.3.0.18 -> PROJECT SERVER Routine maintenance\n10.3.0.29 -> PROJECT SERVER Normal project work\n10.3.0.36 -> PROJECT SERVER Repeated archive access\n\nThe security workstation accessed the archive repeatedly.",

        evidence:"Security desk workstation repeatedly accessed project archive",
        points:15
      },

      /* Traces the security workstation to its assigned account. */
      "trace 10.3.0.36": {
        text:"WORKSTATION REVIEW\n\nDevice: SECURITY-DESK-01\nAddress: 10.3.0.36\nAssigned account: JACKSON_SEC\nArchive access: Repeated\nRisk: HIGH\n\nThe workstation is assigned to Jackson Brink.",

        evidence:"Repeated archive access associated with JACKSON_SEC",
        points:15
      },

      /* Reviews employee accounts and their normal responsibilities. */
      "check accounts": {
        text:"PRIVILEGED ACCOUNT AUDIT\n\nKEANU_IT Routine admin tasks\nTHOMAS_OPS Normal project work\nJACKSON_SEC Archive access outside assigned duties\nSARAH_HR Normal HR access\nMICHAEL_PA Normal project access\n\nJACKSON_SEC activity does not match the account's usual role.",

        evidence:"JACKSON_SEC accessed files outside normal duties",
        points:15
      },

      /* Reviews the data access audit to identify suspicious activity. */
      "view logs": {
        text:"DATA ACCESS AUDIT\n\n14:02 Project archive opened JACKSON_SEC\n14:07 Bulk file export started JACKSON_SEC\n14:11 Export completed JACKSON_SEC\n14:14 External transfer alert JACKSON_SEC\n\nThe audit trail links the unusual export to JACKSON_SEC.",

        evidence:"Audit trail links bulk export to JACKSON_SEC",
        points:20
      },

      /* Checks internal messages for suspicious links or attachments. */
      "inspect email": {
        text:"INTERNAL MESSAGE REVIEW\n\nA routine project update contains no suspicious links or attachments.\n\nThis line of inquiry did not reveal a phishing attempt. Consider permissions and file transfers.",

        // Null means this command does not add evidence.
        evidence:null
      },

      /* Checks employee permissions for accessing project files. */
      "check permissions": {
        text:"ACCESS CONTROL REVIEW\n\nKEANU_IT: System maintenance\nTHOMAS_OPS: Project management\nJACKSON_SEC: Security monitoring\nSARAH_HR: HR records\nMICHAEL_PA: Project read access\n\nJACKSON_SEC has no approved reason to export the project archive.",

        evidence:"Permission review shows unauthorized archive access",
        points:15
      },

      /* Checks where confidential files were transferred. */
      "check transfers": {
        text:"TRANSFER MONITOR\n\n14:14 Outbound transfer detected\nSource: 10.3.0.36\nDestination: UNKNOWN EXTERNAL STORAGE\nData category: CONFIDENTIAL PROJECT FILES\nTransfer size: Unusual\n\nThe transfer originated from the security workstation.",

        evidence:"External transfer destination matches the security workstation",
        points:20
      },

      /* Reviews USB connections during the incident. */
      "check usb": {
        text:"REMOVABLE MEDIA AUDIT\n\nUSB device connected to SECURITY-DESK-01\nDevice label: STORAGE-DEVICE-04\nConnection time: 14:05\nRemoval time: 14:18\n\nThe device was connected during the incident. Its owner is not confirmed.",

        evidence:"Removable storage connected during incident",
        points:10
      },

      /* Checks employee building access records. */
      "check badges": {
        text:"BUILDING ACCESS REPORT\n\n13:45 Keanu Crocker - IT Room\n13:50 Thomas Carpenter - Operations\n13:55 Jackson Brink - Security Desk\n14:00 Sarah Miller - HR\n14:05 Michael Reed - Project Office\n\nJackson's badge was recorded at the security desk during the incident.",

        evidence:"Jackson was at the security desk during the incident",
        points:15
      },

      /* Shows all available commands. */
      "help": {
        text:"AVAILABLE COMMANDS\n\nhelp\nscan network\nshow connections\ntrace 10.3.0.36\ncheck accounts\nview logs\ninspect email\ncheck permissions\ncheck transfers\ncheck usb\ncheck badges\nshow evidence\nstatus\nclear"
      }
    }
  }
];

/* Keeps track of which case the player is currently playing.*/
/* Array positions start at 0, so Case 1 is position 0. */
let currentCaseIndex = 0;

/* Stores the player's total score. */
let score = 0;

/* A Set stores the IDs of cases the player has completed.*/
/* A Set prevents the same case from being counted twice. */
const completedCases = new Set();

/* Stores evidence separately for each case. */
const evidenceByCase = {};

/* Stores how many accusations the player has made per case. */
const attemptsByCase = {};

/* Stores which commands the player has already used. */
const discoveredCommandsByCase = {};

/* This shortcut finds an HTML element using its ID.*/
/* Example: $("score") finds the element with id="score". */
const $ = id => document.getElementById(id);

/* Finds the terminal output area in the HTML page. */
const output = $("terminalOutput");


/* Returns the case the player is currently investigating. */
function currentCase() {
  return cases[currentCaseIndex];
}

/* Returns the evidence collected in the current case. */
/* If no evidence list exists yet, an empty list is created. */
function caseEvidence() {
  const id = currentCase().id;

  if (!evidenceByCase[id]) {
    evidenceByCase[id] = [];
  }

  return evidenceByCase[id];
}

/* Returns the number of accusations made in this case. */
/* If no attempts have been made, it returns 0. */
function caseAttempts() {
  return attemptsByCase[currentCase().id] || 0;
}

/* Returns the commands discovered in the current case. */
/* A Set prevents duplicate command entries. */
function discovered() {
  const id = currentCase().id;

  if (!discoveredCommandsByCase[id]) {
    discoveredCommandsByCase[id] = new Set();
  }

  return discoveredCommandsByCase[id];
}

/* Adds a message to the terminal screen. */
/* The optional command parameter displays the command */
/* the player entered before showing the result. */
function printToTerminal(text, command = "") {

  /* Creates a new HTML div for the terminal message. */
  const line = document.createElement("div");
  line.className = "terminal-entry";

  /* If a command was entered, display it in the terminal. */
  if (command) {
    const cmd = document.createElement("span");
    cmd.className = "command-echo";

    cmd.textContent = "\nanalyst@lab:~$ " + command + "\n";

    line.appendChild(cmd);
  }

  /* Creates another span for the command's result. */
  const body = document.createElement("span");
  body.textContent = text;

  line.appendChild(body);

  /* Adds the message to the terminal. */
  output.appendChild(line);

  /* Automatically scrolls to the newest message. */
  output.scrollTop = output.scrollHeight;
}

/* Saves new evidence and awards points to the player. */
/* Returns true if new evidence was added. */
function addEvidence(title, points = 0) {

  /* Gets the evidence list for the current case. */
  const list = caseEvidence();

  /* Checks whether this evidence has already been collected. */
  if (list.some(item => item.title === title)) {

    /* Prevents the player from collecting the same clue twice. */
    printToTerminal("[NOTICE] This evidence is already in your locker.");

    return false;
  }

  /* Adds the new evidence and its point value. */
  list.push({ title, points });

  /* Adds the evidence points to the total score. */
  score += points;

  /* Refreshes the evidence locker and score display. */
  renderEvidence();
  updateScore();
  updateProgress();

  /* Tells the player that the evidence was saved. */
  printToTerminal("[EVIDENCE SAVED] " + title);

  return true;
}

/* This function handles commands entered by the player. */
/* It checks whether the command exists and runs the */
/* matching investigation action. */
function runCommand(raw) {

  /* Removes extra spaces and converts the command to lowercase. */
  /* This makes commands easier to enter. */
  const command = raw.trim().toLowerCase();

  /* Does nothing if the player enters an empty command. */
  if (!command) return;

  /* CLEAR COMMAND: */
  /* Removes all previous messages from the terminal. */
  if (command === "clear") {
    output.textContent = "Terminal cleared. Type help to see available commands.";
    return;
  }

  /* SHOW EVIDENCE COMMAND: */
  /* Displays all evidence collected in the current case. */
  if (command === "show evidence") {
    const list = caseEvidence();

    printToTerminal(
      list.length
        ? "COLLECTED EVIDENCE\n\n" +
          list.map((e, i) => `${i + 1}. ${e.title}`).join("\n")
        : "No evidence collected yet.",
      raw
    );

    return;
  }

  /* STATUS COMMAND: */
  /* Displays the player's current investigation progress. */
  if (command === "status") {
    printToTerminal(
      `CASE STATUS\n\nCase: ${currentCase().title}\nEvidence collected: ${caseEvidence().length}\nRequired evidence: ${currentCase().requiredEvidence.length}\nAttempts: ${caseAttempts()}\nScore: ${score}\nCases completed: ${completedCases.size}/${cases.length}`,
      raw
    );

    return;
  }

  /* Looks for the command inside the current case's command list. */
  const entry = currentCase().commands[command];

  /* If the command does not exist, display an error. */
  if (!entry) {
    printToTerminal(
      "COMMAND NOT RECOGNIZED.\nType help to view available commands.",
      raw
    );

    return;
  }

  /* Displays the result of the command. */
  printToTerminal(entry.text, raw);

  /* Saves the command as something the player discovered. */
  discovered().add(command);

  /* If the command contains evidence, save it. */
  if (entry.evidence) {
    addEvidence(entry.evidence, entry.points || 0);
  }

  /* Refreshes the employee accounts and progress display. */
  renderAccounts();
  updateProgress();
}

/* Displays all collected evidence on the game screen. */
function renderEvidence() {

  /* Gets the evidence for the current case. */
  const list = caseEvidence();

  /* Finds the evidence locker and its count display. */
  const target = $("evidenceList");

  /* Updates the number of collected evidence items. */
  $("evidenceCount").textContent = `${list.length} FOUND`;

  /* Clears the old evidence display. */
  target.innerHTML = "";

  /* If the player has no evidence, show a helpful message. */
  if (!list.length) {
    target.innerHTML =
      '<div class="empty-state">No evidence collected yet.<br>Investigate the network to find clues.</div>';

    return;
  }

  /* Creates a display row for every evidence item. */
  list.forEach((item, index) => {

    const row = document.createElement("div");
    row.className = "evidence-item";

    /* Creates the diamond icon beside the evidence. */
    const icon = document.createElement("span");
    icon.className = "evidence-icon";
    icon.textContent = "◆";

    /* Creates a container for the evidence details. */
    const details = document.createElement("div");

    /* Displays the evidence number. */
    const heading = document.createElement("b");
    heading.textContent = `Evidence ${index + 1}`;

    /* Displays the actual evidence description. */
    const description = document.createElement("small");
    description.textContent = item.title;

    /* Adds the heading and description to the details container. */
    details.append(heading, description);

    /* Adds everything to the evidence row. */
    row.append(icon, details);

    /* Adds the completed row to the evidence locker. */
    target.appendChild(row);
  });
}

/* Displays all suspects and their account information. */
/* Account statuses change after the player investigates. */
function renderAccounts() {

  /* Gets information about the current case. */
  const c = currentCase();

  /* Finds the account list in the HTML page. */
  const target = $("accountList");

  /* Clears the previous account display. */
  target.innerHTML = "";

  /* Checks whether the player has investigated accounts
   * or traced a device.
   */
  const inspected =
    discovered().has("check accounts") ||
    [...discovered()].some(command => command.startsWith("trace "));

  /* Goes through every suspect in the current case. */
  c.suspects.forEach(person => {

    const row = document.createElement("div");
    row.className = "account-row";

    /* A suspect is flagged if the player has investigated
     * and that suspect's status is marked suspicious.
     */
    const flagged = inspected && person.status === "Suspicious";

    /* Determines what status should appear beside the suspect. */
    const state = inspected
      ? (flagged ? "FLAGGED" : "REVIEWED")
      : "UNKNOWN";

    /* Creates the suspect's first-letter avatar. */
    const avatar = document.createElement("span");
    avatar.className = "account-avatar";
    avatar.textContent = person.name[0];

    /* Creates the suspect's information container. */
    const details = document.createElement("div");

    /* Displays the suspect's name. */
    const name = document.createElement("b");
    name.textContent = person.name;

    /* Displays the suspect's job and account name. */
    const role = document.createElement("small");
    role.textContent = `${person.role} · ${person.account}`;

    details.append(name, role);

    /* Creates the status badge. */
    const badge = document.createElement("span");

    /* Gives the badge a class based on the suspect's status. */
    badge.className =
      "state " + (flagged ? "flagged" : inspected ? "clear" : "unknown");

    badge.textContent = state;

    /* Adds the avatar, details, and status to the row. */
    row.append(avatar, details, badge);

    /* Adds the row to the account list. */
    target.appendChild(row);
  });

  /* Displays how many employee records are in the case. */
  $("accountCount").textContent = `${c.suspects.length} RECORDS`;
}

/* Updates the score shown on the game screen. */
function updateScore() {

  /* Converts the score to text and adds zeros in front
   * when needed, so the score always uses three digits.
   */
  $("score").textContent = String(score).padStart(3, "0");
}

/* Updates the progress bar based on required evidence.
 * Only evidence listed in requiredEvidence counts toward
 * the case completion percentage.
 */
function updateProgress() {

  const c = currentCase();
  const evidence = caseEvidence();

  /* Gets the total number of required evidence items. */
  const required = c.requiredEvidence.length;

  /* Counts how many required evidence items have been found. */
  const matched = evidence.filter(item =>
    c.requiredEvidence.includes(item.title)
  ).length;

  /* Calculates the percentage of required evidence collected. */
  const percent = Math.min(100, matched / required * 100);

  /* Changes the width of the progress bar. */
  $("progressFill").style.width = percent + "%";

  /* Displays the number of required clues collected. */
  $("progressText").textContent =
    `${matched}/${required} required evidence items collected`;
}

// Creates a button for each suspect in the current case.
// The player clicks one of these buttons to make an accusation.
function renderSuspects() {

  const target = $("suspectChoices");

  // Clears the previous suspect buttons.
  target.innerHTML = "";

  // Creates a button for every suspect.
  currentCase().suspects.forEach(person => {

    const button = document.createElement("button");

    button.className = "suspect-button";

    // Stores the suspect's ID inside the button.
    // This ID is used when the player makes an accusation.
    button.dataset.suspect = person.id;

    // Displays the suspect's name on the button.
    button.textContent = person.name;

    // Prevents accusations after the case is completed.
    button.disabled = completedCases.has(currentCase().id);

    target.appendChild(button);
  });
}

// Loads all information for the currently selected case.
// This function updates the case title, introduction,
// terminal, evidence, suspects, and progress display.
function renderCase() {

  const c = currentCase();

  // Displays the case number using three digits.
  $("caseNumber").textContent =
    `/ CASE ${String(c.id).padStart(3, "0")}`;

  // Updates the clock/status display with the case number.
  $("clock").textContent =
    `CASE ${String(c.id).padStart(3, "0")}`;

  // Displays the case title and introduction.
  $("caseTitle").textContent = c.title;
  $("caseIntro").textContent = c.intro;

  // Displays the case difficulty.
  $("difficulty").textContent = c.difficulty;

  // Resets the case result's styling.
  $("caseResult").className = "case-result";

  // Displays whether the case has already been solved.
  $("caseResult").textContent =
    completedCases.has(c.id)
      ? "CASE SOLVED. You can replay this case."
      : "The case is still open.";

  // Resets the terminal with the current case information.
  output.textContent =
    `CYBER//INVESTIGATION OS v2.0\nLoaded ${c.title}.\nType help to see the available commands.`;

  // Refreshes all the case information on the screen.
  renderEvidence();
  renderAccounts();
  renderSuspects();
  renderCaseList();
  updateProgress();
}

// Displays all cases in the sidebar.
// A case becomes unlocked after the previous case
// has been successfully completed.
function renderCaseList() {

  const list = $("caseList");

  // Removes the old case list.
  list.innerHTML = "";

  // Goes through every case in the game.
  cases.forEach((c, index) => {

    // The first case is always unlocked.
    // Every other case requires the previous case to be solved.
    const unlocked =
      index === 0 || completedCases.has(cases[index - 1].id);

    // Creates a button for the case.
    const button = document.createElement("button");

    // Adds styling depending on whether the case is active
    // or locked.
    button.className =
      "case-link" +
      (index === currentCaseIndex ? " active" : "") +
      (!unlocked ? " locked" : "");

    // Prevents the player from clicking locked cases.
    button.disabled = !unlocked;

    // Creates the case title.
    const title = document.createElement("strong");

    title.textContent =
      `CASE ${String(c.id).padStart(3, "0")} · ${c.title}`;

    // Creates the case status underneath the title.
    const status = document.createElement("small");

    // Displays COMPLETED, the difficulty, or LOCKED.
    status.textContent = completedCases.has(c.id)
      ? "✓ COMPLETED"
      : unlocked
        ? c.difficulty
        : "🔒 LOCKED";

    // Adds the title and status to the button.
    button.append(title, status);

    // When clicked, switches to the selected case.
    button.addEventListener("click", () => {

      // Updates the currently selected case.
      currentCaseIndex = index;

      // Loads the selected case onto the screen.
      renderCase();
    });

    // Adds the button to the case list.
    list.appendChild(button);
  });
}

// Checks whether the player's selected suspect is correct.
// The player must collect all required evidence before
// the game allows an accusation to succeed.
function makeAccusation(id) {

  const c = currentCase();

  // Stops the player from making another accusation
  // if this case has already been completed.
  if (completedCases.has(c.id)) return;

  // Gets the evidence collected in the current case.
  const evidence = caseEvidence();

  // Finds all required evidence the player has collected.
  const matched = evidence.filter(item =>
    c.requiredEvidence.includes(item.title)
  );

  // Finds the required evidence that is still missing.
  const missing = c.requiredEvidence.filter(required =>
    !evidence.some(item => item.title === required)
  );

  // If the player has not collected all required evidence,
  // they cannot successfully solve the case.
  if (matched.length < c.requiredEvidence.length) {

    $("caseResult").className = "case-result failure";

    // Tells the player how many clues are missing.
    $("caseResult").textContent =
      `INSUFFICIENT EVIDENCE. You have ${matched.length} of ${c.requiredEvidence.length} required clues. Missing: ${missing.join("; ")}`;

    return;
  }

  // Adds one to the number of accusation attempts.
  attemptsByCase[c.id] = caseAttempts() + 1;

  // Checks whether the selected suspect is the correct culprit.
  if (id === c.culprit) {

    // Marks the case as completed.
    completedCases.add(c.id);

    // Awards 100 points for solving on the first attempt.
    // Awards 50 points for solving after another attempt.
    const bonus = caseAttempts() === 1 ? 100 : 50;

    // Adds the bonus points to the player's score.
    score += bonus;

    // Changes the result message to show success.
    $("caseResult").className = "case-result success";

    // Displays the suspect's name and points earned.
    $("caseResult").textContent =
      `CASE SOLVED! You correctly identified ${c.suspects.find(s => s.id === id).name}. +${bonus} points. ${caseAttempts() === 1 ? "First-attempt bonus awarded!" : "The next case is unlocked."}`;

    // Disables all suspect buttons after solving the case.
    $("suspectChoices")
      .querySelectorAll("button")
      .forEach(button => button.disabled = true);

    // Updates the case list so the next case unlocks.
    renderCaseList();

    // Updates the player's score display.
    updateScore();

  } else {

    // Removes 10 points for an incorrect accusation.
    // Math.max prevents the score from dropping below zero.
    score = Math.max(0, score - 10);

    // Changes the result message to show the incorrect guess.
    $("caseResult").className = "case-result failure";

    // Gives the player a message encouraging more investigation.
    $("caseResult").textContent =
      "INCORRECT ACCUSATION. Your evidence does not support this suspect. Review the timeline and account records. -10 points.";

    // Updates the score after the penalty.
    updateScore();
  }
}

// Handles the command form when the player presses Enter
// or clicks the terminal's submit button.
$("commandForm").addEventListener("submit", event => {

  // Prevents the browser from refreshing the page.
  event.preventDefault();

  // Finds the command input box.
  const input = $("commandInput");

  // Sends the player's command to the command processor.
  runCommand(input.value);

  // Clears the input box after the command runs.
  input.value = "";

  // Places the cursor back in the input box.
  input.focus();
});

/*QUICK COMMAND BUTTONS*/

// Finds every button with a data-command attribute.
// These buttons let players run commands without typing.
document.querySelectorAll("[data-command]").forEach(button => {

  button.addEventListener("click", () => {

    // Runs the command stored inside the button's
    // data-command attribute.
    runCommand(button.dataset.command);
  });
});



/*SUSPECT SELECTION EVENT*/

// Listens for clicks inside the suspect choices area.
// This lets the player select a suspect and make an accusation.
$("suspectChoices").addEventListener("click", event => {

  // Checks whether the clicked element is a suspect button.
  const button = event.target.closest("[data-suspect]");

  // If a suspect button was clicked, submit that suspect's ID
  // to the accusation function.
  if (button) {
    makeAccusation(button.dataset.suspect);
  }
});

// START GAME

// Loads the first case when the game starts.
renderCase();

// Displays the starting score.
updateScore();