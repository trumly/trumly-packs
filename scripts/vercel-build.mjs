// The build command of this repository's Vercel project (vercel.json). Every deployment checks the packs;
// a production deployment (a commit to main) also publishes them and asks the spec site to redeploy. A preview of the `stg`
// branch publishes to the staging registry instead (stg/packs.tgz and the spec site's stg deploy hook), so versions can be tried
// on stg before they are locked.
// The project serves only the placeholder page in public/.
import { spawnSync } from 'node:child_process';
import { channelOf } from './publish.mjs';

const run = (...args) => {
  if (spawnSync('npm', args, { stdio: 'inherit' }).status !== 0) process.exit(1);
};
run('run', 'check');
run('test');
run('run', 'pack');
const channel = channelOf();
if (channel) {
  // staging signs with its own key (sign.mjs KEYS), which the production site never trusts
  const stg = channel === 'stg' ? ['--', '--stg'] : [];
  run('run', 'sign:packs', ...stg);
  run('run', 'publish:packs', ...stg);
} else
  console.log(
    `Not publishing (VERCEL_ENV=${process.env.VERCEL_ENV ?? 'unset'}, VERCEL_TARGET_ENV=${process.env.VERCEL_TARGET_ENV ?? 'unset'}, branch ${process.env.VERCEL_GIT_COMMIT_REF ?? 'unset'}): only production (main) and the stg environment (branch stg) publish.`
  );
