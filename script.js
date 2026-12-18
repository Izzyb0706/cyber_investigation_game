// CYBER INVESTIGATION
// Edit this file to change case stories, commands, evidence, suspects, and scoring.
// All networks, IP addresses, people, and events are fictional game data.

const cases = [
  
  /*Case 1*/
  {
    id: 1, title: "The System Breach", difficulty: "BEGINNER",
    intro: "An unknown user accessed Northstar Analytics' internal server. Determine which employee account was compromised and identify the person responsible.",
    culprit: "keanu",
    suspects: [
      {id:"keanu",name:"Keanu Crocker",role:"IT Technician",account:"KEANU_IT",status:"Suspicious"},
      {id:"thomas",name:"Thomas Carpenter",role:"Operations Manager",account:"THOMAS_OPS",status:"Normal"},
      {id:"jackson",name:"Jackson Brink",role:"Security Officer",account:"JACKSON_SEC",status:"Normal"}
    ],

    commands: {
      "scan network": {text:"Scanning fictional training network...\n\n10.0.0.10  MAIN SERVER       [ONLINE]\n10.0.0.21  WORKSTATION A     [ONLINE]\n10.0.0.32  WORKSTATION B     [ONLINE]\n10.0.0.77  UNKNOWN DEVICE    [FLAGGED]\n\nWARNING: One unknown device was found.", evidence:"Unknown device detected on the company network", points:10},
      "show connections": {text:"ACTIVE CONNECTIONS\n\n10.0.0.21 -> 10.0.0.10  Employee workstation to server\n10.0.0.32 -> 10.0.0.10  Employee workstation to server\n10.0.0.77 -> 10.0.0.10  Unknown device to server\n\nThe unknown device connection needs review.", evidence:null},
      "trace 10.0.0.77": {text:"SIMULATED DEVICE TRACE\n\nAddress: 10.0.0.77\nDevice label: UNREGISTERED-LAPTOP\nAssociated account: KEANU_IT\nFirst seen: 21:43\nRisk: HIGH\n\nThe device is associated with Keanu Crocker's account. This is a clue, not proof of who was using it.", evidence:"Unknown device activity linked to account KEANU_IT", points:15},
      "check accounts": {text:"EMPLOYEE ACCOUNT AUDIT\n\nKEANU_IT    Failed sign-ins: 12   Unusual access: YES\nTHOMAS_OPS  Failed sign-ins: 0    Unusual access: NO\nJACKSON_SEC   Failed sign-ins: 1    Unusual access: NO\n\nKEANU_IT has unusual sign-in activity. Continue checking the logs.", evidence:"KEANU_IT shows repeated failed sign-ins", points:10},
      "view logs": {text:"SERVER SECURITY LOG — EXCERPT\n\n21:41  Failed sign-in  Account: KEANU_IT\n21:42  Failed sign-in  Account: KEANU_IT\n21:43  Successful sign-in  Account: KEANU_IT\n21:44  Unusual file access  Account: KEANU_IT\n\nThe logs show the account was used, but account activity alone does not prove who was at the keyboard.", evidence:"Server log shows unusual access through KEANU_IT", points:15},
      "inspect email": {text:"MAILBOX REVIEW — KEANU_IT\n\nSubject: Urgent IT access review\nSender: support@northstar-help.example\nAttachment: access_review.html\n\nThe message is suspicious and may have tricked an employee into revealing account information. This is a simulated phishing clue.", evidence:"Suspicious email may have exposed KEANU_IT credentials", points:10},
      "help": {text:"AVAILABLE CASE COMMANDS\n\nhelp                 Show this command list\nscan network         Find devices in the fictional network\nshow connections     Review simulated network connections\ntrace 10.0.0.77      Investigate the flagged device\ncheck accounts       Review employee account activity\nview logs            Read server security events\ninspect email        Examine the suspicious email\nshow evidence        Review collected evidence\nstatus               Show case progress\nclear                Clear the terminal display\n\nTip: collect evidence before making an accusation."}
    }
  },

  /*Case 2*/
  {
    id: 2, title: "The Phishing Trap", difficulty: "INTERMEDIATE",
    intro: "Several employees received a convincing fake password-reset email. One account was used to access a restricted project folder. Find the compromised account and identify the responsible employee.",
    culprit: "thomas",
    suspects: [
      {id:"keanu",name:"Keanu Crocker",role:"IT Technician",account:"KEANU_IT",status:"Normal"},
      {id:"thomas",name:"Thomas Carpenter",role:"Operations Manager",account:"THOMAS_OPS",status:"Suspicious"},
      {id:"jackson",name:"Jackson Brink",role:"Security Officer",account:"JACKSON_SEC",status:"Normal"}
    ],

    commands: {
      "scan network": {text:"Scanning simulated office network...\n\n10.2.0.10  FILE SERVER       [ONLINE]\n10.2.0.25  HR WORKSTATION    [ONLINE]\n10.2.0.41  OPS WORKSTATION   [ONLINE]\n10.2.0.90  EXTERNAL SESSION  [FLAGGED]\n\nAn unfamiliar external session was recorded.",evidence:"Unfamiliar external session discovered",points:10},
      "show connections": {text:"CONNECTION REVIEW\n\n10.2.0.25 -> 10.2.0.10  Normal file access\n10.2.0.41 -> 10.2.0.10  Repeated restricted-folder access\n10.2.0.90 -> 10.2.0.10  External session\n\nThe operations workstation needs review.",evidence:null},
      "trace 10.2.0.90": {text:"SIMULATED SESSION TRACE\n\nSession: 10.2.0.90\nOrigin label: Unknown external endpoint\nAccount used: THOMAS_OPS\nTime: 08:16\nRisk: HIGH\n\nThe session used Thomas Carpenter's account. This does not establish who controlled the session.",evidence:"External session used THOMAS_OPS",points:15},
      "check accounts": {text:"ACCOUNT AUDIT\n\nKEANU_IT    Sign-ins normal\nTHOMAS_OPS  Password reset requested after email received\nJACKSON_SEC   Sign-ins normal\n\nTHOMAS_OPS has a password-reset event that needs investigation.",evidence:"THOMAS_OPS password reset followed suspicious email",points:15},
      "view logs": {text:"FILE SERVER LOG\n\n08:14  Password reset requested  THOMAS_OPS\n08:16  New session established  THOMAS_OPS\n08:19  Restricted folder opened  THOMAS_OPS\n08:21  Session ended\n\nThe timeline connects the reset event with restricted file access.",evidence:"File server timeline links reset and restricted access",points:15},
      "inspect email": {text:"EMAIL FORENSICS\n\nSubject: Your account will expire today\nSender: account-team@northstar-security.example\nLink label: Review password\n\nThe sender domain is not the company's real domain. The message is a simulated phishing attempt.",evidence:"Fake password-reset email identified",points:10},
      "help": {text:"AVAILABLE CASE COMMANDS\n\nhelp | scan network | show connections\ntrace 10.2.0.90 | check accounts | view logs\ninspect email | show evidence | status | clear"}
    }
  },

/*Case 3*/
  {
    id: 3, title: "The Insider Threat", difficulty: "ADVANCED",
    intro: "Confidential project files have appeared outside the company. The access came from an employee account during approved working hours. Review the audit trail and identify the insider responsible.",
    culprit: "jackson",
    suspects: [
      {id:"keanu",name:"Keanu Crocker",role:"IT Technician",account:"KEANU_IT",status:"Normal"},
      {id:"thomas",name:"Thomas Carpenter",role:"Operations Manager",account:"THOMAS_OPS",status:"Normal"},
      {id:"jackson",name:"Jackson Brink",role:"Security Officer",account:"JACKSON_SEC",status:"Suspicious"}
    ],

    commands: {
      "scan network": {text:"SCANNING INTERNAL FILE ENVIRONMENT...\n\n10.3.0.10  PROJECT SERVER   [ONLINE]\n10.3.0.18  IT WORKSTATION    [ONLINE]\n10.3.0.29  OPS WORKSTATION   [ONLINE]\n10.3.0.36  SECURITY DESK     [ONLINE]\n\nNo unknown device found. Investigate authorized account activity.",evidence:"No unknown device; incident involves an authorized account",points:10},
      "show connections": {text:"CONNECTION SUMMARY\n\n10.3.0.18 -> PROJECT SERVER  Routine maintenance\n10.3.0.29 -> PROJECT SERVER  Normal project work\n10.3.0.36 -> PROJECT SERVER  Repeated archive access\n\nThe security desk workstation accessed the archive repeatedly.",evidence:"Security desk workstation repeatedly accessed project archive",points:15},
      "trace 10.3.0.36": {text:"WORKSTATION REVIEW\n\nDevice: SECURITY-DESK-01\nAddress: 10.3.0.36\nAssigned account: JACKSON_SEC\nArchive access: Repeated\nRisk: HIGH\n\nThe assigned account is Jackson Brink's. Check the audit records for more context.",evidence:"Repeated archive access associated with JACKSON_SEC",points:15},
      "check accounts": {text:"PRIVILEGED ACCOUNT AUDIT\n\nALEX_IT    Routine admin tasks only\nSARAH_OPS  Project access within normal pattern\nJACKSON_SEC   Archive access outside assigned duties\n\nJACKSON_SEC activity does not match the account's usual role.",evidence:"JACKSON_SEC accessed files outside normal duties",points:15},
      "view logs": {text:"DATA ACCESS AUDIT\n\n14:02  Project archive opened  JACKSON_SEC\n14:07  Bulk file export started  JACKSON_SEC\n14:11  Export completed  JACKSON_SEC\n14:14  External transfer alert  JACKSON_SEC\n\nThe audit trail links the unusual export and transfer alert to JACKSON_SEC.",evidence:"Audit trail links bulk export to JACKSON_SEC",points:20},
      "inspect email": {text:"INTERNAL MESSAGE REVIEW\n\nA routine project update contains no suspicious links or attachments.\n\nThis line of inquiry did not reveal a phishing attempt. Try comparing account permissions and file-access logs.",evidence:null},
      "help": {text:"AVAILABLE CASE COMMANDS\n\nhelp | scan network | show connections\ntrace 10.3.0.36 | check accounts | view logs\ninspect email | show evidence | status | clear"}
    }
  }
];

let currentCaseIndex = 0;
let score = 0;
let completedCases = new Set();
let evidenceByCase = {};
let attemptsByCase = {};
let discoveredCommandsByCase = {};

const $ = id => document.getElementById(id);
const output = $("terminalOutput");

function currentCase(){ return cases[currentCaseIndex]; }
function caseEvidence(){ return evidenceByCase[currentCase().id] ||= []; }
function caseAttempts(){ return attemptsByCase[currentCase().id] ||= 0; }
function discovered(){ return discoveredCommandsByCase[currentCase().id] ||= new Set(); }

function printToTerminal(text, command=""){
  const line = document.createElement("div");
  line.className = "terminal-entry";
  if(command){
    const cmd = document.createElement("span");
    cmd.style.color = "#ffffff";
    cmd.textContent = "\nanalyst@lab:~$ " + command + "\n";
    line.appendChild(cmd);
  }
  const body = document.createElement("span");
  body.textContent = text;
  line.appendChild(body);
  output.appendChild(line);
  output.scrollTop = output.scrollHeight;
}

function addEvidence(title, points=0){
  const list = caseEvidence();
  if(list.some(item => item.title === title)) return false;
  list.push({title, points});
  score += points;
  renderEvidence();
  updateScore();
  printToTerminal("[EVIDENCE SAVED] " + title);
  return true;
}

function runCommand(raw){
  const command = raw.trim().toLowerCase();
  if(!command) return;
  if(command === "clear"){ output.textContent = "Terminal cleared. Type help to see available commands."; return; }
  if(command === "show evidence"){
    const list = caseEvidence();
    printToTerminal(list.length ? "COLLECTED EVIDENCE\n\n" + list.map((e,i)=>`${i+1}. ${e.title}`).join("\n") : "No evidence collected yet.", raw);
    return;
  }
  if(command === "status"){
    printToTerminal(`CASE STATUS\n\nCase: ${currentCase().title}\nEvidence: ${caseEvidence().length}\nAttempts: ${caseAttempts()}\nScore: ${score}\nCases completed: ${completedCases.size}/${cases.length}`, raw);
    return;
  }
  const entry = currentCase().commands[command];
  if(!entry){
    printToTerminal("Command not recognized. Type help to see the available commands for this case.", raw);
    return;
  }
  printToTerminal(entry.text, raw);
  if(entry.evidence) addEvidence(entry.evidence, entry.points || 0);
  discovered().add(command);
  renderAccounts();
  updateProgress();
}

function renderEvidence(){
  const list = caseEvidence();
  $("evidenceCount").textContent = `${list.length} FOUND`;
  const target = $("evidenceList");
  target.innerHTML = "";
  if(!list.length){
    target.innerHTML = '<div class="empty-state">No evidence collected yet.<br>Investigate the network to find clues.</div>';
    return;
  }
  list.forEach((item,i)=>{
    const row = document.createElement("div");
    row.className = "evidence-item";
    row.innerHTML = `<span class="evidence-icon">◆</span><div><b>Evidence ${i+1}</b><small></small></div>`;
    row.querySelector("small").textContent = item.title;
    target.appendChild(row);
  });
  updateProgress();
}

function renderAccounts(){
  const c = currentCase();
  $("accountList").innerHTML = "";
  c.suspects.forEach(person=>{
    const row = document.createElement("div");
    row.className = "account-row";
    const inspected = discovered().has("check accounts") || discovered().has("trace 10.0.0.77") || discovered().has("trace 10.2.0.90") || discovered().has("trace 10.3.0.36");
    const flagged = inspected && person.status === "Suspicious";
    const state = inspected ? (flagged ? "FLAGGED" : "REVIEWED") : "UNKNOWN";
    row.innerHTML = `<span class="account-avatar">${person.name[0]}</span><div><b></b><small></small></div><span class="state ${flagged?"flagged":inspected?"clear":"unknown"}">${state}</span>`;
    row.querySelector("b").textContent = person.name;
    row.querySelector("small").textContent = `${person.role} · ${person.account}`;
    $("accountList").appendChild(row);
  });
}

function updateScore(){
  $("score").textContent = String(score).padStart(3,"0");
}
function updateProgress(){
  const count = caseEvidence().length;
  const pct = Math.min(100, count/4*100);
  $("progressFill").style.width = pct + "%";
  $("progressText").textContent = `${count} evidence item${count===1?"":"s"} collected`;
}

function renderCase(){
  const c = currentCase();
  $("caseNumber").textContent = `/ CASE ${String(c.id).padStart(3,"0")}`;
  $("clock").textContent = `CASE ${String(c.id).padStart(3,"0")}`;
  $("caseTitle").textContent = c.title;
  $("caseIntro").textContent = c.intro;
  $("difficulty").textContent = c.difficulty;
  $("caseResult").className = "case-result";
  $("caseResult").textContent = completedCases.has(c.id) ? "CASE SOLVED. You can replay this case or select another unlocked case." : "The case is still open.";
  $("suspectChoices").querySelectorAll("button").forEach(btn=>btn.disabled = completedCases.has(c.id));
  output.textContent = `CYBER//INVESTIGATION OS v1.0\nLoaded ${c.title}.\nType help to see the available commands.`;
  renderEvidence();
  renderAccounts();
  renderCaseList();
  updateProgress();
}

function renderCaseList(){
  const list = $("caseList");
  list.innerHTML = "";
  cases.forEach((c,index)=>{
    const unlocked = index === 0 || completedCases.has(cases[index-1].id);
    const btn = document.createElement("button");
    btn.className = "case-link" + (index===currentCaseIndex?" active":"") + (!unlocked?" locked":"");
    btn.disabled = !unlocked;
    const strong = document.createElement("strong");
    strong.textContent = `CASE ${String(c.id).padStart(3,"0")} · ${c.title}`;
    const small = document.createElement("small");
    small.textContent = completedCases.has(c.id) ? "✓ COMPLETED" : unlocked ? c.difficulty : "🔒 LOCKED";
    btn.append(strong,small);
    btn.addEventListener("click",()=>{currentCaseIndex=index;renderCase();});
    list.appendChild(btn);
  });
}

function makeAccusation(id){
  const c = currentCase();
  if(completedCases.has(c.id)) return;
  const evidence = caseEvidence();
  if(evidence.length < 3){
    $("caseResult").className = "case-result failure";
    $("caseResult").textContent = `Not enough evidence. Collect at least 3 clues before making an accusation. You currently have ${evidence.length}.`;
    return;
  }
  attemptsByCase[c.id] = caseAttempts()+1;
  if(id === c.culprit){
    completedCases.add(c.id);
    score += 50;
    $("caseResult").className = "case-result success";
    $("caseResult").textContent = `CASE SOLVED! You correctly identified ${c.suspects.find(s=>s.id===id).name}. +50 points. The next case is now unlocked.`;
    $("suspectChoices").querySelectorAll("button").forEach(btn=>btn.disabled=true);
    renderCaseList();
    updateScore();
  } else {
    score = Math.max(0,score-5);
    $("caseResult").className = "case-result failure";
    $("caseResult").textContent = "Incorrect accusation. The evidence does not support that conclusion. Review the logs and account activity. -5 points.";
    updateScore();
  }
}

$("commandForm").addEventListener("submit",event=>{
  event.preventDefault();
  const input = $("commandInput");
  runCommand(input.value);
  input.value = "";
  input.focus();
});
document.querySelectorAll("[data-command]").forEach(btn=>{
  btn.addEventListener("click",()=>runCommand(btn.dataset.command));
});
$("suspectChoices").addEventListener("click",event=>{
  const button = event.target.closest("[data-suspect]");
  if(button) makeAccusation(button.dataset.suspect);
});

// Start a fresh investigation.
renderCase();
updateScore();
