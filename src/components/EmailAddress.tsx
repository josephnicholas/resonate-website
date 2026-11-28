/**
 * An email address that, when it must wrap in a narrow column, breaks before
 * the `@` rather than mid-word (`…@gmai` / `l.com`).
 */
export function EmailAddress({ address }: { address: string }) {
  const at = address.indexOf('@')
  if (at < 0) return <>{address}</>
  return (
    <>
      {address.slice(0, at)}
      <wbr />
      {address.slice(at)}
    </>
  )
}
