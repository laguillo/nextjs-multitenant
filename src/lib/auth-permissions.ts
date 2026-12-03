import { createAccessControl } from 'better-auth/plugins/access';
import {
  defaultStatements,
  memberAc,
  ownerAc
} from 'better-auth/plugins/organization/access';

const statement = {
  ...defaultStatements,
  project: ['create', 'share', 'update', 'delete']
} as const;

const ac = createAccessControl(statement);

// Start from Better Auth's built-in owner/member permissions and add the
// project resource on top. Defining roles from scratch dropped the `member`
// statements, so owners could not add, remove or invite members.
const member = ac.newRole({
  ...memberAc.statements,
  project: ['create']
});

const owner = ac.newRole({
  ...ownerAc.statements,
  project: ['create', 'share', 'update', 'delete']
});

export { ac, member, owner, statement };
