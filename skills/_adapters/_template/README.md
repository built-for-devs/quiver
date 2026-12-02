# Adapter template

Copy this folder to support a tool Artemis has no adapter for.

```
cp -R adapters/_template adapters/<category>-<tool>
mv adapters/<category>-<tool>/SKILL.template.md adapters/<category>-<tool>/SKILL.md
```

Then set `name` to the folder name, fill the `metadata` keys, write the interface table for the category (copy it from any shipped adapter in the same category, so every tool in a category implements the same operations), and describe each call.

Field names that differ between workspaces never go in the adapter. They go in the workspace's integrations config in Quiver, which `/artemis:onboarding` fills in.

Write a custom adapter in your own plugin layer when your fields or source don't fit the interface.
