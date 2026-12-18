// Startup file for cPanel / Passenger / LiteSpeed hosting.
//
// Those hosts load the startup file with require(), which can't reliably load SvelteKit's
// build/index.js because it's an ES module. This file can always be require()d, and it
// starts index.js with import(), which CommonJS is allowed to call.
//
// It must stay .cjs: .mjs is always an ES module, and .js counts as one here too
// ("type": "module" in package.json), so require() would hit the same problem again.
//
// Copy it into build/, next to index.js. With plain node, PM2 or Docker you don't need it:
// run build/index.js directly.
(async () => {
  try {
    await import('./index.js');
  } catch (err) {
    console.error('Failed to start app:', err);
    process.exit(1);
  }
})();
