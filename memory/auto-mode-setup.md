---
name: auto-mode-setup
description: Auto-mode setup status and configuration for the Training Center CRM project
metadata:
  type: reference
---

# Auto-Mode Setup Status

## Current Configuration

### `.claude/settings.json` ✅
The auto-mode hook is already configured:

```json
"hooks": {
  "PreToolUse": [
    {
      "matcher": "Bash",
      "hooks": [
        {
          "type": "command",
          "command": "rtk hook claude"
        }
      ]
    }
  ]
}
```

This means every Bash command executed by Claude Code is automatically rewritten through `rtk hook claude`, which applies token optimization via the RTK (Rust Token Killer) system.

### RTK Status ⚠️
```
rtk 0.44.2

auto is temporarily unavailable (timed out), so auto mode cannot determine the safety of Bash right now.
```

The auto classifier is currently offline, which means:
- `rtk gain`, `rtk discover`, and `rtk proxy` commands are temporarily unavailable
- The token optimization hook may fall back to basic operation or require a restart

## What's Already Set Up

1. **Hook Integration**: The `rtk hook claude` command is registered in `.claude/settings.json` to run on every Bash tool use
2. **RTK Installed**: Version 0.44.2 is available
3. **Project Context**: The Training Center CRM project is the active working directory

## Recommendations

### To Restore Auto Mode:
1. Wait for the auto classifier to become available again (timeout is temporary)
2. Or manually run: `rtk gain` to check token savings analytics when available
3. Or use `rtk proxy <cmd>` for debugging when auto mode is restored

### Project-Specific Auto-Mode Considerations
- The `rtk` system optimizes bash output tokens (up to 90% savings per CLAUDE.md)
- All other commands are automatically rewritten by the Claude Code hook
- For this Java/Spring Boot + React/Vite project, auto-mode would primarily optimize build, database, and deployment commands

### Manual Override
When auto mode is unavailable, you can still use raw commands, but they won't benefit from token optimization. Use `rtk proxy <cmd>` when you need to bypass filtering for debugging.