'use strict';
(() => {
  const repo = 'dr4lera/tallgrass-craft-client';
  const releaseRoot = `https://github.com/${repo}/releases/`;
  const patterns = {
    windows: /^Tallgrass-Craft-[\d.]+-win-x64\.exe$/,
    arm64: /^Tallgrass-Craft-[\d.]+-mac-arm64\.dmg$/,
    x64: /^Tallgrass-Craft-[\d.]+-mac-x64\.dmg$/
  };
  const prefixes = { windows: '64-bit installer', arm64: 'M1 or newer', x64: 'Intel processor' };
  const status = document.querySelector('#release-status');
  const safeAsset = a => a && a.state === 'uploaded' && Number.isFinite(a.size) && a.size > 0 &&
    typeof a.browser_download_url === 'string' && a.browser_download_url.startsWith(releaseRoot + 'download/');
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
    signal: controller.signal, headers: { Accept: 'application/vnd.github+json' }
  }).then(r => { if (!r.ok) throw new Error('Release check unavailable'); return r.json(); }).then(release => {
    if (release.draft || release.prerelease || !/^v\d+\.\d+\.\d+$/.test(release.tag_name) ||
        !Array.isArray(release.assets) || !release.html_url?.startsWith(releaseRoot + 'tag/')) throw new Error('Invalid release');
    const chosen = Object.fromEntries(Object.entries(patterns).map(([platform, pattern]) =>
      [platform, release.assets.find(a => safeAsset(a) && pattern.test(a.name))]));
    // Do not mix installers across versions when a release is still being published.
    if (Object.values(chosen).some(a => !a)) throw new Error('Release installers incomplete');
    const version = release.tag_name.slice(1);
    document.querySelectorAll('[data-version]').forEach(el => { el.textContent = version; });
    document.querySelectorAll('[data-release]').forEach(el => { el.href = release.html_url; });
    for (const [platform, asset] of Object.entries(chosen)) {
      document.querySelector(`[data-download="${platform}"]`).href = asset.browser_download_url;
      document.querySelector(`[data-meta="${platform}"]`).textContent =
        `${prefixes[platform]} · ${Math.round(asset.size / 1048576)} MB${platform === 'windows' ? '' : ' DMG'}`;
    }
    const checksums = release.assets.find(a => safeAsset(a) && a.name === 'SHA256SUMS.txt');
    document.querySelectorAll('[data-checksums]').forEach(el => {
      // A new release without checksums should open its release page, not an older checksum file.
      el.href = checksums ? checksums.browser_download_url : release.html_url;
      el.textContent = checksums ? 'File checksums' : 'Release files';
    });
    status.textContent = `Installers from the latest published ${version} release.`;
  }).catch(() => {
    status.textContent = 'Showing verified 0.4.0 downloads. All releases has the latest files.';
  }).finally(() => clearTimeout(timeout));
})();
