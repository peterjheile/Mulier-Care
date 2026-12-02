import type { Access, CollectionConfig, FieldAccess } from 'payload'

import { isAdmin } from '../../access/isAdmin'
import { isAdminOrEditor } from '../../access/isAdminOrEditor'
import { preventLastAdminDeletion, preventLastAdminDemotion } from './hooks/protectLastAdmin'

// Admins can access every user; editors can access only their own record.
const adminOrSelf: Access = ({ req: { user } }) => {
  if (!user || user.collection !== 'users') return false
  if (user.role === 'admin') return true
  if (user.role !== 'editor') return false

  return {
    id: { equals: user.id },
  }
}

// Field access must return a boolean, rather than a document filter.
const adminRoleAccess: FieldAccess = ({ req: { user } }) =>
  user?.collection === 'users' && user.role === 'admin'

export const Users: CollectionConfig = {
  slug: 'users',
  access: {
    admin: isAdminOrEditor,
    create: isAdmin,
    delete: isAdmin,
    read: adminOrSelf,
    update: adminOrSelf,
  },
  admin: {
    defaultColumns: ['name', 'email'],
    useAsTitle: 'name',
  },
  auth: true,
  fields: [
    {
      name: 'name',
      type: 'text',
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      access: {
        create: adminRoleAccess,
        update: adminRoleAccess,
      },
      options: [
        {
          label: 'Admin',
          value: 'admin',
        },
        {
          label: 'Editor',
          value: 'editor',
        },
      ],
    },
  ],
  hooks: {
    beforeChange: [preventLastAdminDemotion],
    beforeDelete: [preventLastAdminDeletion],
  },
  timestamps: true,
}
