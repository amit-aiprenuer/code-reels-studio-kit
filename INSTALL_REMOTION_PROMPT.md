# Install Remotion in Claude Code

**How to use:** open Claude Code in the folder where you want your video project, then copy everything in the box below and paste it in.

```text
Set up Remotion on this computer so I can make videos with you in Claude Code.

First, check what is already here and tell me:
- Is Node.js installed, and is it a current LTS version? If it is missing or too old, stop and tell me how to install it from nodejs.org.
- Is there already a Remotion project in this folder (look for "remotion" in package.json)? If yes, do not create another one or change its version. Skip step 1 and run the remaining steps inside that project.

Then do these steps in order:

1. Create a blank project in a new folder called "my-video", and go into it:
   npx create-video@latest --yes --blank my-video
   If a folder with that name already exists, ask me for another name. Never overwrite it.

2. From inside the project folder, install the official Remotion Agent Skills, so you follow Remotion's own best practices:
   npx remotion skills add
   If it asks which agent to install for, choose Claude Code. Install for this project only.

3. Test that it works:
   - Make a simple 3-second video that says "Remotion is ready", 1080x1920, 30 fps.
   - Render it to out/test.mp4.
   - Check that the file exists, then open one frame and confirm the text is visible.

4. Start the preview with "npm run dev", keep it running, and give me the link.

Rules:
- Use only the official Remotion packages and the commands above.
- No paid tools, accounts or API keys are needed for this setup. Do not add any.
- If a command fails, show me the error, fix the cause and try again. Do not skip a step silently.

When you finish, tell me in simple words:
- where the project folder is
- which Remotion version was installed
- which skills were installed
- whether the test video worked
- whether I need to restart Claude Code to see the new skills
- one example prompt I can use to make my first video
```

## Your first video

After the setup, open Claude Code inside the `my-video` folder and try:

```text
/remotion-best-practices Make a 10-second vertical title animation for my business. Use a dark blue background and white text. Slide the title up into view and hold it on screen.
```

## Good to know

- **Cost:** Remotion is free for individuals and small companies. Larger companies need a paid licence. Check the current rules at https://www.remotion.dev/docs/license/pricing
- **Official guide:** https://www.remotion.dev/docs/agents
