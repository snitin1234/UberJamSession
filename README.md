# Uber Long Trips MVP Simulator

An interactive web-based simulator demonstrating MVP features for improving Uber's long-distance ride (50+ miles) completion rates. Built for product leadership jam sessions.

## 📁 Project Structure

```
uber-long-trips-simulator/
├── index.html                         # Main interactive simulator
├── presentation.html                  # HTML presentation deck
├── css/
│   └── style.css                     # Simulator styling
├── js/
│   └── script.js                     # Simulator logic
├── presentation/
│   ├── css/
│   │   └── presentation.css          # Presentation styling
│   └── js/
│       └── presentation.js           # Presentation navigation
├── images/
│   ├── logos/
│   │   ├── Uber-app-logo.png         # Uber rider app logo
│   │   └── Uber-Driver-app-logo.png  # Uber driver app logo
│   └── screenshots/
│       ├── Uber-app-screen.jpg        # Rider app reference
│       ├── Uber-Driver-app-1.png      # Driver app reference
│       └── Uber-Driver-app-2.png      # Driver app reference
├── docs/
│   └── Long_Trips_MVP_Solution.pptx   # Original MVP strategy PPT
└── README.md                          # This file
```

## 🎯 Features

### Dual-App Simulator
- **Uber Rider App** - Dark theme with rider-focused features
- **Uber Driver App** - Dark theme with driver-focused features
- Side-by-side iPhone mockups for comprehensive demos
- Independent feature selection for each app

### MVP Features Implemented

#### 🚗 Rider App Features
1. **Pre-Scheduled Long Trip**
   - Book trips up to 7 days in advance
   - Locked-in pricing with no surge
   - Driver commitment 2 hours before pickup
   - Priority matching guarantee

2. **Planned Stops Feature**
   - Add up to 1 stop during long trips
   - Stop types: Gas, Rest, Food
   - Timer pauses during stops (max 15 min)
   - Driver sees stops upfront

3. **Trip Amenities View**
   - View Long Trip Pro driver profiles
   - See available amenities (chargers, water, luggage space)
   - Check driver stats and ratings
   - Confirm vehicle details

#### 👨‍✈️ Driver App Features
1. **Return Trip Guarantee**
   - 50% fare bonus if no return trip within 60 minutes
   - Clear earnings breakdown
   - Reduces deadhead risk
   - Increases acceptance rates

2. **Transparent Trip Preview**
   - See full destination before accepting
   - Visual route map
   - Distance and time estimates
   - Earnings preview

3. **Long Trip Badge & Priority**
   - Enroll in Long Trip Pro program
   - Priority matching for 50+ mile trips
   - Special driver badge
   - Higher earnings potential

## 🚀 How to Run

### Interactive Simulator
1. Open `index.html` in any modern web browser
2. No server setup required - runs entirely client-side

**Usage:**
- **Select Features**: Use dropdown menus to choose features
- **Auto-Play**: Click "Play Simulation" for automated demo
- **Pause/Resume**: Pause during playback to explain features
- **Manual Control**: Select features individually from dropdowns

### HTML Presentation
1. Open `presentation.html` in any modern web browser
2. Navigate with:
   - **Arrow Keys** (← →) or **Click** navigation arrows
   - **Number Keys** (1-9) to jump to specific slides
   - **Home/End** keys for first/last slide
   - **F** key for fullscreen mode

**Features:**
- 12 professional slides with visual content
- Smooth transitions and animations
- Includes link to live interactive demo
- Mobile-friendly with swipe support

## 💡 Tech Stack

- **HTML5** - Semantic structure
- **CSS3** - Modern styling with:
  - CSS Grid & Flexbox layouts
  - CSS Animations
  - Gradients & transitions
  - Dark theme implementation
- **Vanilla JavaScript** - No frameworks, lightweight interactions

## 🎨 Design Features

- Realistic iPhone mockup with notch and rounded corners
- Authentic Uber branding with official logos
- Dark mode UI for both apps
- Smooth animations and transitions
- Responsive design
- Interactive elements with hover states

## 📊 Based on MVP Strategy

The features are based on a 3-pillar approach to solve long-trip completion issues:

1. **Pillar 1: Driver Incentives & Guarantees**
   - Target: +25% acceptance rate

2. **Pillar 2: Enhanced Matching & Commitment**
   - Target: -40% cancellation rate

3. **Pillar 3: Trip Experience Improvements**
   - Target: +15% satisfaction score

See `docs/Long_Trips_MVP_Solution.pptx` for complete strategy details.

## 🎯 Use Cases

- **Product Jam Sessions** - Interactive feature demonstrations
- **Stakeholder Presentations** - Visual MVP concepts
- **User Testing** - Prototype validation
- **Design Reviews** - UI/UX feedback sessions

## 📝 Notes

- All features are visual prototypes (non-functional buttons)
- Designed for desktop viewing at 1920x1080 or higher
- Best viewed in Chrome, Safari, or Firefox
- Mobile responsive layout available for smaller screens

## 🔄 Future Enhancements

- Add actual map integration
- Implement data persistence
- Add more interactive states
- Create additional rider/driver scenarios
- Add animation effects for ride matching

## 📄 License

Internal prototype for Uber product strategy sessions.

---

**Built for**: Uber Long Trips Product Strategy
**Last Updated**: February 2026
