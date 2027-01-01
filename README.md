# Marginalia

An out-of-character (OOC) assistant for [Lumiverse](https://docs.lumiverse.chat/). Brainstorm plot, dig into characters, check your lore, tidy up your lorebooks, draft character cards, or just talk shop without touching your roleplay chat. Inspired by [ST-Copilot](https://github.com/Supker/ST-Copilot) for SillyTavern.

## Features

**Chatting**
- Sidebar tab (plus a fullscreen mode) that follows your theme: colors, fonts, light/dark
- Fullscreen layout with the context panel on the left, chat in the middle and the drafts on the right. Drag the edges of the side panels to resize them (double-click to reset)
- Streaming replies with markdown, plus copy, edit, delete, regenerate and continue on any message
- **Voices:** Default, Danny, Blair and Woinker, each editable. A voice only changes how the assistant talks, never what it writes into your lorebooks or chat
- **Chat settings:** for each session, choose what it reads (nothing, the open chat, or any card and its lorebook), its own connection, voice, reply length and custom prompts, plus pin, duplicate, export and clear
- **Cache aware:** preset changes warn you when they will break your prompt cache
- **Sessions:** several saved conversations per chat, auto-named from your first message
- **General mode:** use it with no chat open
- Pick which connection (model) Marginalia uses, separate from your chat
- Chat font size (small, medium, large) and a jump-to-latest button when you scroll up

**Context you control**
- Recent chat messages (slider), or hand-pick exact messages and ranges
- Character card and persona toggles
- The message slider, card, persona and lorebook toggles and token budget are remembered per chat, with **Make default** and **Reset** buttons in the context viewer
- Hidden chat messages are skipped unless you turn on **Read hidden chat messages**
- Search the lorebook entries in the context viewer, and sort them by original order, A–Z or size
- Triggered lorebook entries with a token budget, plus per-entry exclude and pin
- **Context viewer:** see exactly what gets sent, with rough token counts. Defaults, attachments, lorebook and messages sit in collapsible groups, with a bar showing where your tokens go. Add your model's context window in the settings to see how full it is
- Editable system prompt and reply length (Auto / Short / Medium / Long)
- **Custom prompts:** your own standing instructions (for example "avoid generic fantasy names"). Each one can be switched on or off and sent with every reply, or only while drafting cards, lorebooks or personas

**Attachments**
The paperclip opens a menu:
- **Upload file:** text files and images
- **Character card:** pick from your library, sent to Danny as the card's JSON
- **Persona:** pick a persona and choose which of its add-ons to send along with it
- **Lorebook:** pick a lorebook, then choose which entries to send, or send them all
- **Preset:** pick a preset (your current one is at the top), then choose which prompt blocks to send. Sampler parameters, the block order, and your current Prompt Variable selections go along as text, and block on/off states match what your chat actually uses

Pickers are searchable galleries with avatars (personas also show their title). Attachments are kept per session, can be switched on or off without removing them, and show up in the context viewer under **Attached**. Attaching the same thing again replaces the old version.

**Lorebook maker**
- Ask Danny to create a new lorebook. The draft appears in the **Lorebook** tab of the **Drafts** panel, where you can edit the name, every entry's title, keys and text, add or remove entries, or ask Danny for any number of extra entries
- Entries collapse to one line, with expand/collapse all and a filter for big books
- Danny can also choose activation settings (always active, secondary keys, position and depth, order, priority, chance, recursion, sticky/cooldown/delay) and say why. They stay tucked in a collapsed **Activation settings** section per entry, grouped into Activation, Placement, Recursion and Timing, with optional hints and a reset button
- **Create lorebook** makes a real lorebook with all the entries (you can switch it on globally at the same time)
- The draft stays **linked** to the real lorebook: keep editing (or ask Danny for changes) and press **Save changes**, or turn on auto-save. Saving only updates what changed, and warns you if the lorebook was edited in Lumiverse in the meantime
- **Open an existing lorebook** from the Lorebook tab to edit any of your lorebooks the same way
- Attach a lorebook to a character or chat from Lumiverse's World Book panel

**Persona maker**
- Ask Danny to draft a persona, or open one of your existing personas in the **Persona** tab
- Edit the name, title, description and add-ons (switch each on or off), then **Create persona**, or **Save changes** if it's linked, with the same conflict check and auto-save option as lorebooks

**Character card maker**
- Ask Danny to draft a card from your chat. The draft appears in the Card panel, where you can edit it before creating the card
- Cards made with Marginalia stay linked: keep editing and **Save changes** (or auto-save) to update the real card
- **Open an existing card** from the Card tab to edit any card in your library. You can edit the fields Marginalia manages (name, description, scenario, first message, alternate greetings, creator notes, tags); everything else on the card is left alone
- Pick a card template, up to **3 example cards per template** (each style keeps its own examples, chosen in a gallery), and your own style notes
- **Variants:** start from any card in your library, or one you just made, and tell Danny what to change. The base card is the only reference, so the rest of the card stays as it was

**Changes you approve**
- **Preset edits:** with a preset attached, ask for a change to one of its blocks. You review a diff and choose **Apply to preset** or **Apply to a copy** (it leaves your original untouched), with undo
- **Preset changes:** with a preset attached, ask for new prompt blocks, blocks turned on or off, or prompt variables added and set. One card lists everything, with **Apply to preset** or **Apply to a copy**, and undo. Locked blocks are left alone and nothing is deleted (undo only removes what that card added)
- **Lorebook proposals:** ask for a new or updated entry and approve it from a card. Pick the target lorebook (the one attached to the character, or any of yours), with undo
- **Chat edits:** ask for a fix to a numbered chat message and review a word-level diff before applying. Undo refuses to overwrite anything you've edited since

Nothing in your chats, lorebooks or card library is changed without your tap on **Approve** or **Create**.

**Settings and shortcuts**
- Settings open in a popup, grouped by what they do, with a reset-all button (it keeps your connection and mode)
- Shortcuts while Marginalia is focused: `Alt+F` fullscreen, `Alt+X` context, `Alt+D` drafts, `Alt+,` settings, `Alt+B` jump to latest

## Install

1. In Lumiverse, open the **Extensions** panel.
2. Install from GitHub: `https://github.com/dantalionsama/danny_copilot`
3. Approve the permissions below and enable the extension.

A **Marginalia** tab appears in the sidebar.

## Permissions

| Permission | Used for |
|---|---|
| `generation` | Generating replies and reading which lorebook entries are triggered |
| `chats`, `chat_mutation` | Reading the active chat, and applying chat edits you approve |
| `characters` | Reading character cards and their attached lorebooks, and creating and updating cards you approve |
| `personas` | Reading your personas and their add-ons, and creating and updating personas you approve |
| `world_books` | Reading lorebooks you attach, and creating lorebooks and entries you approve |
| `presets` | Reading presets you attach, and applying block edits you approve |

Your Marginalia history, settings and attachments are stored per user by Lumiverse. Chat context and attachments only go to the connection you choose.

## Notes

- Token counts are rough estimates (characters ÷ 4; images are estimated from their size), not a real tokenizer.
- Images need a vision-capable model. They are resized before being stored.
- The lorebook uses Lumiverse's own activation rules, so it matches what a normal generation would trigger.
- Very large attachments are trimmed at about 250k tokens each, and there's a cap on how much text one session can hold. Attachments are sent with every message while they're switched on, so toggle big ones off when you don't need them.
- Global persona add-ons aren't supported yet. Only a persona's own add-ons can be attached.
- Lorebook, chat-edit, card and lorebook-draft features can each be switched off in the settings (⚙).
- Presets are optional: if you don't approve the `presets` permission, everything else keeps working.

## Credits

Built by Risa for Lumiverse. Concept and layout inspired by [ST-Copilot](https://github.com/Supker/ST-Copilot) by Supker. No code was copied.
