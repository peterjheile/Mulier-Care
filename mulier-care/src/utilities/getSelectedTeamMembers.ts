import configPromise from '@payload-config'
import { connection } from 'next/server'
import { getPayload } from 'payload'

type MemberSelection = {
  member?: number | { id: number } | null
}

/** Resolve published members in the order chosen in the block. */
export async function getSelectedTeamMembers(
  selections?: MemberSelection[] | null,
) {
  const ids = Array.from(
    new Set(
      (selections ?? []).flatMap(({ member }) => {
        const id = typeof member === 'object' && member ? member.id : member
        return typeof id === 'number' && Number.isFinite(id) ? [id] : []
      }),
    ),
  )

  if (ids.length === 0) return []

  await connection()
  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({
    collection: 'team-members',
    overrideAccess: false,
    user: null,
    draft: false,
    depth: 1,
    pagination: false,
    limit: ids.length,
    where: {
      and: [{ id: { in: ids } }, { _status: { equals: 'published' } }],
    },
  })

  // Do not trust populated relationships from page drafts to be public.
  const byID = new Map(docs.map((member) => [member.id, member]))
  return ids.flatMap((id) => {
    const member = byID.get(id)
    return member ? [member] : []
  })
}
