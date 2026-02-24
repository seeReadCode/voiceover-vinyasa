#voice-over vinyasa

```prompt Sonnet 4.6
Create a web page that guides a user through an intermediate 40 minute vinyasa flow. Include free use photos of the poses and narration of the flow with announcements audible via voiceover or other screen readers and show the name of the pose rendered in sanskrit. The user should be able to select from a few different flows based on their mood, target muscles, or an auto-selected routine based on a text input of how they are feeling. Flow recommendations should be improved based on aggregate feedback as well as personal feedback. Include a test suite. Please go ahead and deploy for testing.

vinyasa-app.jsx
https://claude.ai/public/artifacts/c5f5b6b4-524a-412c-8066-dfafb89f76c9
```

Use with VoiceOver on Max.  To turn on/off use `cmd`+`f5`.


aritfact running via [claudio-silva/claude-artifact-runner](https://github.com/claudio-silva/claude-artifact-runner)

dev

```sh
npx serve vinyasa-app.jsx
```

build
```sh
npx run-claude-artifact build vinyasa-app.jsx
```

