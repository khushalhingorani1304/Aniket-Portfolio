---
description: How to deploy the portfolio to Vercel
---
To deploy your portfolio to Vercel, follow these steps:

1.  **Open a Terminal**: You can use the terminal in your IDE (VS Code) or PowerShell.

2.  **Login to Vercel** (if you haven't already):
    Run the following command and follow the instructions in your browser:
    ```bash
    npx vercel login
    ```

3.  **Deploy Pre-Production (Preview)**:
    Run the following command to create a preview deployment. You can just hit "Enter" for all the default prompts (project name, settings, etc.):
    ```bash
    npx vercel
    ```

4.  **Deploy to Production**:
    Once you are happy with the preview, run this command to deploy to your live production URL:
    ```bash
    npx vercel --prod
    ```

**Note**: Since your project is a simple static site (HTML/CSS/JS), Vercel will automatically detect the settings. You shouldn't need to change any build configurations.
