Drop short 20-40 second MP4/WebM demo clips in this folder (public/demos/), e.g.:
- nela-ride.mp4
- nela-admin.mp4
- handyhack.mp4
- whenly.mp4
- atrium.mp4
- quiet-browser.mp4
- local-agent.mp4

Then add `demoVideo: '/demos/<filename>.mp4'` (and optional `demoLinks: [{ label: '...', url: '...' }]`)
to the matching project entry in `src/data/systemsLab.js` or `src/data/rdLab.js`.
The ProjectDrawer will automatically display the "Watch Demo" / "Play Demo Clip" player on desktop and mobile.
