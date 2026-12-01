---
title: "AI agents"
description: "Skills and prompts that teach AI assistants to write Rhumb diagrams, plus llms.txt and Markdown documentation for tools that read the site."
group: "AI agents"
order: 13
---

# AI agents

An AI assistant knows Mermaid, but not Rhumb's own blocks and rules. Give it one of the files below and it will write diagrams that Rhumb accepts.

## Agent kit

- **Skill (.zip):** upload it in the skills settings of your agent, or unpack it into the skills folder. The agent loads it when it needs it.
- **Prompt:** paste it into custom instructions, a project or a system prompt. The **short** prompt fits small context windows.

The files are built from the same source as this documentation and carry the version of the app. They are listed in [/agents/index.json](/agents/index.json) with checksums.

## For agents that read the site

- [/llms.txt](/llms.txt): a short index of the site.
- [/llms-full.txt](/llms-full.txt): this whole documentation as one Markdown file.
- Each page here has a Markdown twin, for example `/docs/blocks.md`.

## Tips

Ask the agent to start with `flowchart TD`, put text in double quotes and tie every comment to one block. If the editor reports an error, paste the message back to the agent: it begins with the line to fix.

An assistant built into the editor, driven by your own API key, is planned.
