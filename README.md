# 🔥 MEME BOARD - Tech Edition

A modern, feature-rich meme board platform built with vanilla JavaScript, HTML, and CSS. No backend required - everything runs client-side with localStorage persistence!

## ✨ Features

### 🎯 Core Features
- **No Sign-up Required**: Just enter a username and start memeing!
- **Post Memes**: Share memes using image URLs with custom titles
- **Emoji Reactions**: React with 👍, ❤️, 😂, 🔥, and 🚀
- **Comments**: Engage with the community through comments
- **Edit & Delete**: Only meme owners can edit or delete their posts
- **Persistent Data**: All memes, reactions, and comments are saved locally

### 🌟 Special Features
- **Meme of the Day**: Auto-rotating daily meme with deep, meaningful quotes
- **Search Functionality**: Search memes by title, author, or comments
- **Dark/Light Mode**: Toggle between themes with preference persistence
- **Auto-Logout**: Automatic logout after 10 minutes of inactivity
- **Username Memory**: Your username is remembered across sessions
- **Responsive Design**: Works seamlessly on desktop and mobile

### 🎨 UI/UX
- Modern, tech-inspired design
- Smooth animations and transitions
- Gradient accents and glassmorphism effects
- Custom scrollbar styling
- Activity indicator
- Real-time updates

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- That's it! No installation required.

### Installation

1. **Clone or Download** this repository
2. **Open `index.html`** in your web browser
3. **Enter a username** when prompted
4. **Start memeing!**

### Usage

#### Posting a Meme
1. Enter a meme title in the "Meme title..." field
2. Paste an image URL in the "Image URL..." field
3. Click the "Post" button
4. Your meme will appear in the feed!

#### Reacting to Memes
- Click any emoji button (👍, ❤️, 😂, 🔥, 🚀) to react
- Click again to remove your reaction
- See how many people reacted to each emoji

#### Commenting
1. Type your comment in the text field below a meme
2. Press Enter or click the send button
3. Your comment appears instantly!

#### Editing/Deleting Your Memes
- Only visible on memes you posted
- Click the **edit icon** (✏️) to change the title
- Click the **trash icon** (🗑️) to delete the meme

#### Searching
- Use the search bar in the header
- Search by meme title, author name, or comment content
- Results update in real-time as you type

#### Theme Toggle
- Click the **moon/sun icon** in the header
- Toggle between dark and light modes
- Your preference is saved automatically

#### Logout
- Click the logout button next to your username
- Or wait 10 minutes of inactivity for auto-logout

## 🛠️ Technical Details

### Technologies Used
- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with CSS variables and animations
- **Vanilla JavaScript**: No frameworks, pure JS
- **LocalStorage API**: Client-side data persistence
- **Font Awesome**: Icon library

### Data Storage
All data is stored in your browser's localStorage:
- `memes`: Array of all meme objects
- `currentUser`: Currently logged-in username
- `lastActivity`: Timestamp of last user activity
- `theme`: User's theme preference (dark/light)

### Meme Object Structure
```javascript
{
    id: "timestamp-string",
    title: "Meme Title",
    imageUrl: "https://...",
    author: "username",
    timestamp: 1234567890,
    reactions: {
        '👍': ['user1', 'user2'],
        '❤️': ['user3'],
        // ... other emojis
    },
    comments: [
        {
            id: "timestamp-string",
            author: "username",
            text: "Comment text",
            timestamp: 1234567890
        }
    ]
}
```

### Browser Compatibility
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 📱 Responsive Design

The application is fully responsive and adapts to:
- 🖥️ Desktop (1200px+)
- 💻 Laptop (768px - 1199px)
- 📱 Tablet (481px - 767px)
- 📱 Mobile (< 480px)

## 🎨 Color Scheme

### Dark Theme (Default)
- Primary Background: `#0a0e27`
- Secondary Background: `#151b3d`
- Card Background: `#1a2142`
- Accent: `#00d9ff`
- Gradient: Purple to Pink

### Light Theme
- Primary Background: `#f5f7fa`
- Secondary Background: `#ffffff`
- Accent: `#3b82f6`

## 🔒 Privacy & Security

- **No Server**: Everything runs locally in your browser
- **No Tracking**: No analytics or data collection
- **No Accounts**: No passwords or personal data required
- **Local Only**: Data never leaves your device

## 📝 Features Breakdown

### Meme of the Day
- 7 pre-defined meaningful memes
- Changes daily based on day of the year
- Deep philosophical quotes
- High-quality meme images

### Auto-Logout System
- Tracks mouse movement, keyboard input, and clicks
- Resets 10-minute timer on any activity
- Shows alert before logging out
- Clears session data on logout

### Search System
- Real-time filtering
- Searches through:
  - Meme titles
  - Author names
  - Comment text
  - Comment authors
- Case-insensitive matching
- Shows "No results" message when nothing found

## 🎯 User Flow

1. **First Visit**
   - See username modal
   - Enter username
   - Access meme board

2. **Returning Visit**
   - Auto-login if within 10 minutes
   - See all previous memes and data
   - Resume where you left off

3. **Interaction**
   - Post memes
   - React to content
   - Comment on posts
   - Search and explore
   - Manage your content

## 🐛 Known Limitations

- Images must be hosted externally (use image URLs)
- Storage limited by browser localStorage quota (~5-10MB)
- No image upload functionality (URLs only)
- No real-time sync between devices/users
- Data is device-specific

## 💡 Tips

1. **Image URLs**: Use reliable image hosting services like Imgur, ImgFlip, or similar
2. **Performance**: Clear old memes occasionally if the board gets slow
3. **Backup**: Use browser's localStorage viewer to backup your data
4. **Mobile**: Works great on mobile browsers!

## 🚀 Future Enhancements (Ideas)

- [ ] File upload for images
- [ ] Meme categories/tags
- [ ] User profiles
- [ ] Meme voting/sorting
- [ ] GIF support
- [ ] Export/import functionality
- [ ] Share meme feature
- [ ] Notifications system

## 📄 License

This project is open source and free to use for personal and educational purposes.

## 👨‍💻 Development

The project uses a simple structure:
- `index.html` - Main HTML structure
- `styles.css` - All styling and themes
- `script.js` - Application logic and functionality

Feel free to modify and customize as needed!

## 🎉 Have Fun!

This meme board is all about having fun and sharing laughs. Post your best memes, engage with the community, and enjoy the tech-inspired design!

---

**Made with ❤️ and lots of ☕**

*Remember: A day without laughter is a day wasted!* 😄
