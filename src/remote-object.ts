const POST_PREFIX = "briareus:post:";

/**
 * Builds the remote-object key for a blog post.
 *
 * @param id - Blog post id
 * @returns Remote-object key
 */
export function postRemoteObject(id: string): string {
  return `${POST_PREFIX}${id}`;
}
