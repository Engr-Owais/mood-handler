# Formspree Setup Guide

This guide will walk you through setting up the two Formspree endpoints needed for Her Inner Forecast.

## What is Formspree?

Formspree is a form backend service that allows you to handle form submissions without building your own backend. It's perfect for this project as it provides:
- Email notifications
- Google Sheets integration
- Spam protection
- Free tier available

## Step 1: Create a Formspree Account

1. Go to [https://formspree.io](https://formspree.io)
2. Click "Sign Up" and create a free account
3. Verify your email address

## Step 2: Create Mood Ping Form (Endpoint A)

1. In your Formspree dashboard, click "New Form"
2. Name it: **"Her Inner Forecast - Mood Ping"**
3. After creation, copy the **Form ID** (looks like: `abc123xyz`)
4. Configure the form:
   - **Email notifications**: Enable to receive mood pings via email
   - **Subject line**: The app will send `HER INNER FORECAST PING: New Mood [mood_name]`
5. Update your code:
   - Open `src/components/MoodPing.jsx`
   - Replace `YOUR_FORMSPREE_MOOD_ID` with your actual form ID
   - Example: `useForm("abc123xyz")`

## Step 3: Create Journal Form (Endpoint B)

1. Create another new form in Formspree
2. Name it: **"Her Inner Forecast - Journal"**
3. Copy the **Form ID**
4. Configure the form:
   - **Email notifications**: Optional
   - **Google Sheets integration**: 
     - Click "Integrations"
     - Connect to Google Sheets
     - Select or create a spreadsheet  
     - Map fields:
       - `entry_date` → Date column
       - `journal_text` → Text column
5. Update your code:
   - Open `src/components/SharedJournal.jsx`
   - Replace `YOUR_FORMSPREE_JOURNAL_ID` with your actual form ID

## Step 4: Test Your Forms

1. Start your development server: `npm run dev`
2. Open the app in your browser
3. Test the Mood Ping feature:
   - Click any mood button
   - Check if you receive an email notification (if enabled)
   - Verify in Formspree dashboard under "Submissions"
4. Test the Journal feature:
   - Write a test entry and submit
   - Check your Google Sheet to see if the entry appears
   - Check Formspree dashboard for the submission

## Formspree Free Tier Limits

- 50 submissions per month per form
- Formspree branding on emails
- Basic integrations

If you need more submissions, consider upgrading to a paid plan.

## Troubleshooting

### "Form not found" error
- Double-check that you've replaced the placeholder IDs correctly
- Ensure there are no extra spaces or quotes around the form ID

### Submissions not appearing in Google Sheets
- Verify the Google Sheets integration is properly connected
- Check that field names match exactly: `entry_date` and `journal_text`
- Allow a few seconds for the data to sync

### Not receiving email notifications
- Check your spam folder
- Verify email notifications are enabled in form settings
- Confirm your email address in Formspree account settings

## Alternative: Environment Variables (Recommended for Production)

For better security, use environment variables:

1. Create a `.env` file in your project root:
```
VITE_FORMSPREE_MOOD_ID=your_mood_form_id
VITE_FORMSPREE_JOURNAL_ID=your_journal_form_id
```

2. Update the components to use environment variables:
```javascript
// In MoodPing.jsx
const [state, handleSubmit] = useForm(import.meta.env.VITE_FORMSPREE_MOOD_ID);

// In SharedJournal.jsx
const [state, handleSubmit] = useForm(import.meta.env.VITE_FORMSPREE_JOURNAL_ID);
```

3. Add `.env` to your `.gitignore` to keep IDs private

## Support

If you encounter issues:
- Check [Formspree Documentation](https://help.formspree.io/)
- Contact Formspree support
- Review the browser console for error messages
