/**
 * ContentError — a content problem written for the person editing the site:
 * which file, what is wrong, and what to do. Thrown at build/dev time only;
 * never reaches the public site in a deployed build (the build fails first).
 */
export class ContentError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ContentError";
  }
}
