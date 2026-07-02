"use strict";
// Heft's Jest preset does not transform node_modules (by design — TypeScript's
// own output is expected to already be runnable CJS), so Babel's automatic
// jest.mock() hoisting never runs on the compiled test file: require() calls
// execute in source order, before any jest.mock() that appears after an
// import. Using require() here (instead of import) keeps mock registration
// and module loading in the same textual/execution order, so
// '@services/integration/spfi' and '@services/integration/logger' are mocked
// before permissions.ts (which pulls in @pnp/sp's real ESM-only runtime
// through spfi.ts) is ever required.
jest.mock('@services/integration/spfi', () => ({
    getSp: jest.fn(),
}));
jest.mock('@services/integration/logger', () => ({
    logger: { error: jest.fn(), warn: jest.fn(), info: jest.fn(), verbose: jest.fn() },
}));
const { getSp } = require('@services/integration/spfi');
const { resolveRole, resetRoleCache, canRole, can } = require('./permissions');
// Mirrors @pnp/sp's PermissionKind enum (SharePoint REST/CSOM's well-known,
// stable numeric permission-mask values — see @pnp/sp/security/types.d.ts).
// Kept local (not imported) purely to drive the hasPermissions() test double;
// permissions.ts itself defines the same numeric mirror for the same reason.
const PermissionKind = {
    ViewListItems: 1,
    AddListItems: 2,
    EditListItems: 3,
    ManagePermissions: 26,
    ManageWeb: 31,
};
const mockGetSp = getSp;
function mockSpWithGrantedKinds(grantedKinds) {
    mockGetSp.mockReturnValue({
        web: {
            getCurrentUserEffectivePermissions: jest.fn().mockResolvedValue({ Low: 0, High: 0 }),
            hasPermissions: jest.fn((_perms, kind) => grantedKinds.indexOf(kind) !== -1),
        },
    });
}
describe('resolveRole', () => {
    beforeEach(() => {
        resetRoleCache();
        jest.clearAllMocks();
    });
    it('resolves Owner when ManageWeb is granted', async () => {
        mockSpWithGrantedKinds([PermissionKind.ManageWeb]);
        await expect(resolveRole()).resolves.toBe('owner');
    });
    it('resolves Owner when ManagePermissions is granted', async () => {
        mockSpWithGrantedKinds([PermissionKind.ManagePermissions]);
        await expect(resolveRole()).resolves.toBe('owner');
    });
    it('resolves Member when AddListItems is granted but not owner-level kinds', async () => {
        mockSpWithGrantedKinds([PermissionKind.AddListItems]);
        await expect(resolveRole()).resolves.toBe('member');
    });
    it('resolves Member when EditListItems is granted but not owner-level kinds', async () => {
        mockSpWithGrantedKinds([PermissionKind.EditListItems]);
        await expect(resolveRole()).resolves.toBe('member');
    });
    it('resolves Visitor when neither owner nor member kinds are granted', async () => {
        mockSpWithGrantedKinds([PermissionKind.ViewListItems]);
        await expect(resolveRole()).resolves.toBe('visitor');
    });
    it('fails closed to Visitor when permission resolution throws', async () => {
        mockGetSp.mockReturnValue({
            web: {
                getCurrentUserEffectivePermissions: jest.fn().mockRejectedValue(new Error('network error')),
                hasPermissions: jest.fn(),
            },
        });
        await expect(resolveRole()).resolves.toBe('visitor');
    });
    it('caches the resolved role — getSp is only called once across repeated resolves', async () => {
        mockSpWithGrantedKinds([PermissionKind.ManageWeb]);
        await resolveRole();
        await resolveRole();
        await resolveRole();
        expect(mockGetSp).toHaveBeenCalledTimes(1);
    });
    it('resetRoleCache forces a fresh resolution', async () => {
        mockSpWithGrantedKinds([PermissionKind.ManageWeb]);
        await expect(resolveRole()).resolves.toBe('owner');
        resetRoleCache();
        mockSpWithGrantedKinds([PermissionKind.ViewListItems]);
        await expect(resolveRole()).resolves.toBe('visitor');
    });
    it('de-dupes concurrent in-flight resolutions into a single call', async () => {
        mockSpWithGrantedKinds([PermissionKind.ManageWeb]);
        const [a, b] = await Promise.all([resolveRole(), resolveRole()]);
        expect(a).toBe('owner');
        expect(b).toBe('owner');
        expect(mockGetSp).toHaveBeenCalledTimes(1);
    });
});
describe('canRole (capability matrix, doc 07 §2/§3)', () => {
    it('grants Owner every capability', () => {
        expect(canRole('owner', 'site.managePermissions')).toBe(true);
        expect(canRole('owner', 'cms.edit')).toBe(true);
        expect(canRole('owner', 'insight.view')).toBe(true);
        expect(canRole('owner', 'document.addEdit')).toBe(true);
    });
    it('grants Member content-collaboration capabilities but not owner-only ones', () => {
        expect(canRole('member', 'document.addEdit')).toBe(true);
        expect(canRole('member', 'home.addEvent')).toBe(true);
        expect(canRole('member', 'sme.addProfile')).toBe(true);
        expect(canRole('member', 'site.managePermissions')).toBe(false);
        expect(canRole('member', 'cms.edit')).toBe(false);
    });
    it('Insight is Owner-only (Δ3) — Member and Visitor get no access', () => {
        expect(canRole('owner', 'insight.view')).toBe(true);
        expect(canRole('member', 'insight.view')).toBe(false);
        expect(canRole('visitor', 'insight.view')).toBe(false);
    });
    it('grants Visitor no write/manage capabilities', () => {
        expect(canRole('visitor', 'document.addEdit')).toBe(false);
        expect(canRole('visitor', 'home.addEvent')).toBe(false);
        expect(canRole('visitor', 'sme.addProfile')).toBe(false);
        expect(canRole('visitor', 'cms.edit')).toBe(false);
    });
});
describe('can (resolves role then checks capability)', () => {
    beforeEach(() => {
        resetRoleCache();
        jest.clearAllMocks();
    });
    it('returns true for an Owner-only capability when the user is Owner', async () => {
        mockSpWithGrantedKinds([PermissionKind.ManageWeb]);
        await expect(can('insight.view')).resolves.toBe(true);
    });
    it('returns false for an Owner-only capability when the user is Member', async () => {
        mockSpWithGrantedKinds([PermissionKind.AddListItems]);
        await expect(can('insight.view')).resolves.toBe(false);
    });
    it('returns false for an Owner-only capability when the user is Visitor', async () => {
        mockSpWithGrantedKinds([PermissionKind.ViewListItems]);
        await expect(can('insight.view')).resolves.toBe(false);
    });
});
//# sourceMappingURL=permissions.test.js.map