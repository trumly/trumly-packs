// Publishes dist/packs.tgz to the packs Blob store, a private store the spec site reads at build time.
// Runs inside this repository's Vercel build (see vercel-build.mjs), where the store is connected to the project:
// Vercel gives the build a short-lived OIDC token and BLOB_STORE_ID, so there is no stored secret anywhere.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const PATHNAME = 'packs/packs.tgz';
export const SIG_PATHNAME = 'packs/packs.tgz.sig';
/** Where each channel publishes: prd is what spec.trumly.co serves; stg is the staging registry, built from the `stg` branch. */
export const PATHS = {
  prd: { tgz: PATHNAME, sig: SIG_PATHNAME, hook: 'SPEC_DEPLOY_HOOK' },
  stg: { tgz: 'stg/packs.tgz', sig: 'stg/packs.tgz.sig', hook: 'SPEC_STG_DEPLOY_HOOK' }
};

/**
 * Which registry a Vercel deployment publishes to: a production deployment (main) to prd, a preview of the `stg` branch to stg,
 * anything else to none. Staging may hold versions that are not locked yet, and is signed with its own key (sign.mjs KEYS), so the
 * production site never accepts a staging archive, whatever its lock says.
 */
export function channelOf(env = process.env) {
  if (env.VERCEL_ENV === 'production') return 'prd';
  // the staging custom environment (which holds the staging key) building the `stg` branch; a fork's pull request is a plain
  // preview. VERCEL_TARGET_ENV is the environment's name: cloud's is called Staging, so either is taken.
  if (
    env.VERCEL_ENV === 'preview' &&
    ['stg', 'staging'].includes(env.VERCEL_TARGET_ENV) &&
    env.VERCEL_GIT_COMMIT_REF === 'stg'
  )
    return 'stg';
  return null;
}

/**
 * Whether this run builds for staging, where versions are tried before they are locked: the stg build on Vercel, or a GitHub
 * Actions run for a pull request into `stg` or a push to it. Anything aimed at main still needs every version locked.
 */
export function forStaging(env = process.env) {
  return channelOf(env) === 'stg' || env.GITHUB_BASE_REF === 'stg' || env.GITHUB_REF === 'refs/heads/stg';
}

/** `put` is the Blob client's function; it is passed in so this can be tested without a network. */
export async function publish(file, put, channel = 'prd') {
  const body = readFileSync(file);
  if (body.length < 100) throw new Error(`${file} looks empty (${body.length} bytes); not publishing`);
  const r = await put(PATHS[channel].tgz, body, {
    access: 'private',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/gzip'
  });
  return r.pathname;
}

/** The signature is uploaded first, so a reader never sees a new archive beside an old signature for long, and a build that races a publish fails closed. */
export async function publishSigned(file, put, channel = 'prd') {
  const sig = readFileSync(`${file}.sig`);
  if (sig.length < 50) throw new Error(`${file}.sig looks wrong; not publishing`);
  await put(PATHS[channel].sig, sig, {
    access: 'private',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'text/plain'
  });
  return publish(file, put, channel);
}

/** Asks the spec site to rebuild so it picks up what was just published. An unset hook is a warning, a failed one an error. */
export async function redeploy(
  hook,
  fetchFn = fetch,
  ownProject = process.env.VERCEL_PROJECT_ID,
  name = 'SPEC_DEPLOY_HOOK'
) {
  // A hook made in THIS project would redeploy this project, which publishes and calls the hook again, forever.
  if (hook && ownProject && hook.includes(ownProject))
    throw new Error(
      `${name} is a deploy hook of this packs project, which would redeploy it in a loop. Create the hook in the spec project (Settings, Git, Deploy Hooks) and use that URL.`
    );
  if (!hook) return `${name} is not set; the site will pick this up on its next deploy.`;
  const res = await fetchFn(hook, { method: 'POST' });
  if (!res.ok) throw new Error(`the spec site's deploy hook answered HTTP ${res.status}`);
  return 'Asked the spec site to redeploy.';
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const channel = process.argv.includes('--stg') ? 'stg' : 'prd';
  const file = process.argv.slice(2).find(a => !a.startsWith('--')) ?? 'dist/packs.tgz';
  const { put } = await import('@vercel/blob');
  console.log(`Published ${await publishSigned(file, put, channel)}`);
  const hook = PATHS[channel].hook;
  console.log(await redeploy(process.env[hook], fetch, process.env.VERCEL_PROJECT_ID, hook));
}
