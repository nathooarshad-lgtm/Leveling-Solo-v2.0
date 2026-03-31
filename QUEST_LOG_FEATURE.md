# Daily Quest Log Feature

## Overview
The Quest Log now saves every day's logged activities using **localStorage** and is organized **by day**.

## Features Added

### 1. **Date-Based Storage**
   - Quest logs are now stored as an object with dates as keys
   - Each date contains an array of quest entries
   - Format: `questLog: { "Mon Mar 30 2026": [...entries], "Tue Mar 31 2026": [...entries] }`

### 2. **Date Navigation**
   - **← Previous Day**: View the previous day's quest log
   - **Today**: Jump to today's quest log
   - **Next Day →**: View the next day's quest log (only available if not on today)
   - Date display shows "Today" for current day, or the actual date for past days

### 3. **Automatic Logging**
All activities now automatically log by date:
   - Task completions
   - Rest/Sleep logs
   - Food/Sustenance logs
   - Custom Quests (Knowledge, Physical, Productive, Dark Path)
   - Sleep Timer entries
   - Daily penalties for incomplete tasks
   - XP limit notifications

### 4. **Helper Functions**
   ```javascript
   logQuestEntry(message)        // Adds entry to today's quest log
   getQuestLogForDate(date)      // Retrieves entries for a specific date
   getAllQuestLogDates()         // Gets all dates with quest logs
   previousQuestDay()            // Navigate to previous day
   nextQuestDay()                // Navigate to next day
   todayQuestLog()               // Jump to today
   ```

### 5. **Persistent Storage**
   - All quest logs are automatically saved to localStorage
   - Data persists between browser sessions
   - Backward compatible - old quest logs are automatically migrated to the new format

## How It Works

1. **Every action** (completing a task, logging food, resting) automatically creates an entry
2. **Entry format**: `<action type>: <details> - <xp change>`
3. **Organized by day**: Each new day creates a new section in the quest log
4. **Easy navigation**: Use the date navigation buttons to view past quest logs
5. **Current date display**: The Quest Log panel shows the currently viewed date

## Example Quest Log Structure

```
Today
├─ Task complete (Run 20 minutes) - +12 XP
├─ Sustenance: Consumed apple (Healthy) - +8 XP
├─ Rest: Slept 8 hours - Well rested (+12 XP)
└─ Physical: Workout (30min, hard) - +25 XP

[← Previous Day] [Today] [Next Day →]
```

## Storage Location
- **Browser**: localStorage (device storage)
- **Key**: `lifeRPG`
- **Persistent**: Yes, survives page refreshes and browser restarts

---

# Background Customization Features

## Anime-Themed Backgrounds

### 1. **Preset Anime Backgrounds**
   - **Male Anime Theme**: Dynamic anime-style background with male character elements
   - **Female Anime Theme**: Elegant anime-style background with female character elements
   - **Theme 1 & 2**: Your original backsolo.png and backsolo2.png backgrounds

### 2. **Custom Background Upload**
   - Upload any image from your device
   - Supports all common image formats (JPG, PNG, GIF, WebP)
   - Images are stored as base64 in localStorage
   - **Note**: Custom uploads are device-specific (see cross-device limitations)

### 3. **Background Sources**
   - **Online URLs**: Anime backgrounds from Unsplash (royalty-free)
   - **Local Files**: Your existing backsolo.png and backsolo2.png
   - **Custom Uploads**: Any image from your device

## Background Options

```
🎨 Available Backgrounds:
├── backsolo.png (Theme 1)
├── backsolo2.png (Theme 2)
├── Male Anime (Online)
├── Female Anime (Online)
└── Custom Upload (Any image)
```

## Cross-Device Considerations

**✅ Works Everywhere**: Preset themes and online backgrounds  
**⚠️ Device-Specific**: Custom uploaded backgrounds  
**💡 Solution**: Use cloud-hosted images for cross-device access
