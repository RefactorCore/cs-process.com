# Customer Service Process Manual

A simplified, navigation-first manual for customer service procedures with conditional branching (IF/THEN logic) based on your Google Doc flowchart.

## Features

✅ **Simple Navigation** - Category-based sidebar with procedure counts  
✅ **Conditional Steps** - Clear "IF/THEN" decision branches matching your flowchart  
✅ **Add Articles** - Built-in form to add new procedures  
✅ **Search** - Instant search across all articles  
✅ **Fully Offline** - No internet required after download  
✅ **Clean Design** - Easy to read and follow  

---

## How to Use

1. **Open** `index.html` in any modern web browser
2. **Browse** articles by category in the sidebar
3. **Search** using the search bar at the top
4. **Click** any article to view the full procedure with step-by-step instructions
5. **Follow** the conditional branches (IF boxes) that match your customer's situation

---

## File Structure

```
cs-manual/
├── index.html              ← Open this file
├── css/
│   └── style.css          ← All styling
├── js/
│   └── app.js             ← Application logic
└── data/
    └── articles.js        ← ALL PROCEDURES DATA (edit this to add/modify)
```

---

## How to Add a New Article

### Option 1: Using the Built-In Form (Simple)

1. Click the **"+ Add Article"** button in the header
2. Fill in the form:
   - Title
   - Category (PayPal, Credit Card & iDEAL, or General)
   - Tags (comma-separated)
   - Steps (one per line)
3. Click **"Save Article"**

⚠️ **Note:** Articles added this way are stored in your browser's localStorage and may be lost if you clear browsing data.

### Option 2: Edit `data/articles.js` Directly (Advanced)

For complex procedures with decision branches, edit the `data/articles.js` file.

**Structure:**

```javascript
"your-article-id": {
  id: "your-article-id",
  title: "Your Article Title",
  category: "paypal",  // or "credit" or "general"
  tags: ["tag1", "tag2"],
  steps: [
    {
      type: "step",
      title: "Step Title",
      description: "What to do in this step"
    },
    {
      type: "decision",
      title: "What should you check?",
      options: [
        {
          label: "Option 1",
          steps: [
            {
              type: "step",
              title: "Follow-up step",
              description: "What to do if Option 1"
            }
          ]
        },
        {
          label: "Option 2",
          steps: [
            // nested steps
          ]
        }
      ]
    }
  ]
}
```

---

## Categories

### 💳 PayPal
Procedures for orders paid via PayPal, focused on preventing PayPal disputes.

### 💰 Credit Card & iDEAL
Procedures for credit card and iDEAL payments, focused on preventing chargebacks.

### ❓ General Questions
Common customer questions like order confirmations, tracking, and cancellations.

---

## Current Articles

**PayPal:**
- Did Not Receive Item
- Bad Quality
- Fabrication Error
- Ordered Incorrect Size
- Customer Unhappy
- Received Incorrect Size

**Credit Card & iDEAL:**
- Did Not Receive Item
- Bad Quality
- Fabrication Error
- Ordered Incorrect Size
- Customer Unhappy
- Received Incorrect Size

**General Questions:**
- Order Confirmation Not Received
- Tracking Status Question
- Customer Wants to Cancel Order

---

## Understanding Decision Branches

Decision branches (marked with **🔀 IF**) represent points where you need to check the customer's situation:

```
Step 1: Check tracking status
  ↓
🔀 IF: What is the status?
  → Still In Transit: [steps for in transit]
  → Delivered: [steps for delivered]
  → Lost: [steps for lost]
```

Each option leads to its own set of steps. Follow the path that matches your customer's actual situation.

---

## Tips

- **Print View**: Click the 🖨 Print button on any article to get a printer-friendly version
- **Bookmark**: Use browser bookmarks to quickly access specific articles
- **Step Counts**: Numbers next to each article show total steps (including all branches)
- **Search Tags**: Use search to find articles by keywords like "refund", "tracking", "lost"

---

## Customization

### Change Colors

Edit `css/style.css` and modify the `:root` variables:

```css
:root {
  --primary: #0066cc;    /* Main color */
  --accent: #ff9500;     /* Highlight color */
  --bg: #f5f7fa;         /* Background */
  --surface: #ffffff;    /* Card backgrounds */
}
```

### Add a New Category

1. Open `data/articles.js`
2. Add to the `CATEGORIES` object:

```javascript
CATEGORIES.yourcategory = {
  id: "yourcategory",
  name: "Your Category Name",
  icon: "🎯",
  description: "Description of this category"
};
```

3. Create articles with `category: "yourcategory"`

---

## Browser Compatibility

Works in:
- Chrome / Edge (recommended)
- Firefox
- Safari
- Any modern browser with JavaScript enabled

---

## Version

**Version 1.0** - February 2025  
Based on Google Doc flowchart structure

---

*For support or questions, contact your CS Operations Manager.*
