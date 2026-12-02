# Changelog

## Unreleased
- Choose which extra notifications you get (Settings, "What to hear about"): door buzzed, backup number called, opened by someone, door auto-opened, visitor left, auto-open on, auto-open off. All start off. "Someone is at the door" always arrives.
- Door notifications left on screen after the door is opened (or the visitor leaves) are cleared when you open the app.

## 0.2.0
- Admins can make other people admins, and take it away. Nobody can change their own role.
- Install guide for iPhone and Android (`/install`), with prompts on the join page, Open screen and Settings.
- Invite card copies a complete message (link plus code), with a Share button.
- Setup page links each step to the setup guide, and explains the setup password.
- Fixed: about 1 in 256 generated push keys was a byte short and broke notifications.
- Settings shows when a newer version is available.
- Updates: a weekly GitHub Action opens a pull request with the latest Knock in your repository, and `scripts/sync-upstream.sh` does the same by hand.

## 0.1.0
- First release.
