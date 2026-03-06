export interface User {
    id: string;
    email: string | null;
    createdAt: string;
}

export interface InstagramAccount {
    id: string;
    userId: string;
    accessToken: string;
    instagramId: string;
    username: string;
    connectedAt: string;
}

export interface Automation {
    id: string;
    userId: string;
    keyword: string;
    replyMessage: string;
    isActive: boolean;
    createdAt: string;
}

export interface AutomationLog {
    id: string;
    automationId: string;
    commenterId: string;
    dmSentAt: string;
    success: boolean;
}

interface DB {
    users: User[];
    instagramAccounts: InstagramAccount[];
    automations: Automation[];
    logs: AutomationLog[];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const globalStore = global as any;
if (!globalStore.__db) {
    globalStore.__db = { users: [], instagramAccounts: [], automations: [], logs: [] };
}
const db: DB = globalStore.__db;

function readDB(): DB {
    return db;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function writeDB(_data: DB) {
    // In-memory update happens by reference automatically
}

export function getUser(id: string): User | undefined {
    return readDB().users.find((u) => u.id === id);
}

export function saveUser(user: User) {
    const db = readDB();
    db.users.push(user);
    writeDB(db);
}

export function getInstagramAccount(userId: string): InstagramAccount | undefined {
    return readDB().instagramAccounts.find((a) => a.userId === userId);
}

export function saveInstagramAccount(account: InstagramAccount) {
    const db = readDB();
    const existingIndex = db.instagramAccounts.findIndex((a) => a.userId === account.userId);
    if (existingIndex > -1) {
        db.instagramAccounts[existingIndex] = account;
    } else {
        db.instagramAccounts.push(account);
    }
    writeDB(db);
}

export function getAutomations(userId: string): Automation[] {
    return readDB().automations.filter((a) => a.userId === userId);
}

export function getAutomationByKeyword(keyword: string): Automation | undefined {
    return readDB().automations.find((a) => a.keyword === keyword && a.isActive);
}

export function saveAutomation(automation: Automation) {
    const db = readDB();
    db.automations.push(automation);
    writeDB(db);
}

export function updateAutomation(id: string, data: Partial<Automation>) {
    const db = readDB();
    const index = db.automations.findIndex((a) => a.id === id);
    if (index > -1) {
        db.automations[index] = { ...db.automations[index], ...data };
        writeDB(db);
    }
}

export function getLogs(): AutomationLog[] {
    return readDB().logs;
}

export function saveLog(log: AutomationLog) {
    const db = readDB();
    db.logs.push(log);
    writeDB(db);
}
